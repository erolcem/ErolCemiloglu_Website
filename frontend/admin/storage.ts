// Lets several tabs hold the form at once.
//
// The form keeps its copy of the repository in the browser's database and adds a store to it
// whenever it needs a new one. The browser grants that only when every other tab has let go of
// the database. The library does let go when it is asked to, but a phone suspends the tabs that
// are out of sight, and a suspended tab cannot answer: the tab in use then waits for ten seconds
// and stops with "Timed out opening the database".
//
// So a tab lets go as soon as it is out of sight, before it can be suspended. The library opens
// the database again by itself when it next needs it.
export function releaseDatabaseWhenHidden(): void {
  const connections = new Set<IDBDatabase>();
  const open = IDBFactory.prototype.open;

  IDBFactory.prototype.open = function (...args) {
    const request = open.apply(this, args);
    request.addEventListener('success', () => connections.add(request.result));
    return request;
  };

  // The library's own handler closes the connection and forgets it. Without a handler the
  // connection is still being prepared, so it is left for the next round. Closing one that is
  // already closed does nothing, and work that has begun is finished first.
  const release = () => {
    for (const connection of connections) {
      if (!connection.onversionchange) continue;
      connection.onversionchange(new IDBVersionChangeEvent('versionchange'));
      connections.delete(connection);
    }
  };

  // Work still going on in a hidden tab may open the database again, hence the repetition.
  let timer: ReturnType<typeof setInterval> | undefined;
  const update = () => {
    clearInterval(timer);
    if (document.visibilityState !== 'hidden') return;
    release();
    timer = setInterval(release, 500);
  };

  document.addEventListener('visibilitychange', update);
  window.addEventListener('pagehide', release);
  update();
}
