import fetch from 'node-fetch';

export async function headRequest(url: string) {
  try {
    const resp = await fetch(url, { method: 'HEAD', redirect: 'follow' });
    return { status: resp.status, ok: resp.ok, headers: resp.headers };
  } catch (err) {
    return { status: 0, ok: false, error: err };
  }
}

export async function getRequest(url: string) {
  try {
    const resp = await fetch(url, { method: 'GET', redirect: 'follow' });
    return { status: resp.status, ok: resp.ok, headers: resp.headers, text: await resp.text() };
  } catch (err) {
    return { status: 0, ok: false, error: err };
  }
}
