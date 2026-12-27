-- Read-only. Shows what the public keys can reach at present. It changes nothing.
-- Run it in Supabase > SQL Editor before and after lock_down.sql.

-- Each row is one thing in the public schema that a visitor or a signed-in
-- account may be able to reach, with the rules that apply to it.
select
  case c.relkind when 'r' then 'table' when 'p' then 'table'
                 when 'v' then 'view'  when 'm' then 'materialised view'
                 when 'f' then 'foreign table' end            as kind,
  c.relname                                                   as name,
  pg_get_userbyid(c.relowner)                                 as owner,
  c.relrowsecurity                                            as rls_on,
  concat_ws(', ',
    case when has_table_privilege('anon', c.oid, 'select') then 'read' end,
    case when has_table_privilege('anon', c.oid, 'insert, update, delete, truncate') then 'write' end
  )                                                           as visitor_grants,
  concat_ws(', ',
    case when has_table_privilege('authenticated', c.oid, 'select') then 'read' end,
    case when has_table_privilege('authenticated', c.oid, 'insert, update, delete, truncate') then 'write' end
  )                                                           as signed_in_grants,
  (select string_agg(format('%s [%s] to %s using (%s) check (%s)',
            p.policyname, p.cmd, array_to_string(p.roles, '/'),
            coalesce(p.qual, '-'), coalesce(p.with_check, '-')), E'\n' order by p.policyname)
     from pg_policies p
    where p.schemaname = 'public' and p.tablename = c.relname) as policies
from pg_class c
where c.relnamespace = 'public'::regnamespace
  and c.relkind in ('r', 'p', 'v', 'm', 'f')

union all

-- Functions that run with their owner's rights can step around the rules above.
select 'function (security definer)', p.oid::regprocedure::text, pg_get_userbyid(p.proowner), null,
       case when has_function_privilege('anon', p.oid, 'execute') then 'run' else '' end,
       case when has_function_privilege('authenticated', p.oid, 'execute') then 'run' else '' end,
       null
from pg_proc p
where p.pronamespace = 'public'::regnamespace and p.prosecdef

order by 1, 2;
