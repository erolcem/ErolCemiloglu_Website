-- Closes the old database to everybody except the visitor who reads public rows.
-- Run it once in Supabase > SQL Editor. It deletes no rows, and the dashboard
-- keeps full access. If any statement fails, nothing is changed.

begin;

do $$
declare
  t record;
  p record;
begin
  for t in
    select c.oid::regclass as name, c.relname, c.relkind,
           pg_has_role(current_user, c.relowner, 'usage') as ours
    from pg_class c
    where c.relnamespace = 'public'::regnamespace
      and c.relkind in ('r', 'p', 'v', 'm', 'f')
      -- Leave alone anything that belongs to an extension.
      and not exists (select 1 from pg_depend d
                      where d.classid = 'pg_class'::regclass
                        and d.objid = c.oid and d.deptype = 'e')
  loop
    if not t.ours then
      raise exception '% belongs to another role, so this script cannot close it', t.name;
    end if;

    -- PUBLIC is included because every role inherits what it holds.
    execute format('revoke all on %s from public, anon, authenticated', t.name);

    if t.relkind in ('r', 'p') then
      execute format('alter table %s enable row level security', t.name);

      -- Policies are combined with OR, so one forgotten permissive policy would
      -- defeat the new ones. Hence all of the old ones go.
      for p in select policyname from pg_policies
               where schemaname = 'public' and tablename = t.relname
      loop
        execute format('drop policy %I on %s', p.policyname, t.name);
      end loop;
    end if;
  end loop;

  -- A function can run with its owner's rights and so step around the rules
  -- above. The public pages call none, hence no visitor may run any.
  for t in
    select f.oid::regprocedure as name,
           pg_has_role(current_user, f.proowner, 'usage') as ours
    from pg_proc f
    where f.pronamespace = 'public'::regnamespace
      and not exists (select 1 from pg_depend d
                      where d.classid = 'pg_proc'::regclass
                        and d.objid = f.oid and d.deptype = 'e')
  loop
    if not t.ours then
      raise exception '% belongs to another role, so this script cannot close it', t.name;
    end if;
    execute format('revoke all on routine %s from public, anon, authenticated', t.name);
  end loop;
end
$$;

-- The two tables that the public pages read, and only their public rows.
grant select on public.projects, public.skills to anon;

create policy "Visitors read public projects"
  on public.projects for select to anon using (is_public);

create policy "Visitors read public skills"
  on public.skills for select to anon using (is_public);

commit;
