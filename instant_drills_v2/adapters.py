"""Utilities for binding the module to the host's actual SQLite/API schemas."""
import sqlite3
from contextlib import closing
from .core import Drill


def sqlite_drill_loader(db_path, *, id_column, japanese_column, reference_column, session_column, order_column, target_column=None):
    """Explicitly map inspected columns; do not guess schema or create fake drills.
    Assumes one question per row. For JSON columns, supply a custom load_drills.
    Returns latest conversation or all rows, newest first (host controls ordering).
    """
    def quote(s): return '"'+s.replace('"','""')+'"'
    with closing(sqlite3.connect(db_path)) as db:
        columns={r[1] for r in db.execute('PRAGMA table_info(instant_drills)')}
    required=[id_column,japanese_column,reference_column,session_column,order_column]+([target_column] if target_column else [])
    if any(c not in columns for c in required): raise ValueError('instant_drills schema mapping does not match the actual table')
    select=','.join(quote(c) for c in required[:4])+(','+quote(target_column) if target_column else ',NULL')
    table='instant_drills'; order=quote(order_column); session=quote(session_column)
    def load(source):
        with closing(sqlite3.connect(db_path,timeout=10)) as db:
            q=f'SELECT {select} FROM {table}'
            args=()
            if source=='latest':
                latest=db.execute(f'SELECT {session} FROM {table} ORDER BY {order} DESC, rowid DESC LIMIT 1').fetchone()
                if latest is None:return []
                q+=f' WHERE {session} IS ?'; args=(latest[0],)
            rows=db.execute(q+f' ORDER BY {order} DESC, rowid DESC',args).fetchall()
        return [Drill(str(i),str(j or ''),str(e or ''),str(t or ''),str(s or '')) for i,j,e,s,t in rows]
    return load
