import { makeUUID } from './utils.js';

class Result {
  constructor(success, message = null) {
    this.success = success;
    this.message = message;
  }
}

function _validate(values) {
  if (!values.name) {
    return new Result(false, 'Server name is required');
  }

  if (!values.address) {
    return new Result(false, 'Server address is required');
  }

  // Validate URL
  try {
    // eslint-disable-next-line no-new
    new URL(values.address);
  } catch {
    return new Result(false, 'Invalid URL format');
  }

  return new Result(true);
}

function _populate(server, values) {
  server.name = values.name;
  server.address = values.address.trim();
  server.login = values.login || null;
  server.password = values.password || null;

  return server;
}

export class Servers {
  _STORAGE_KEY = 'transmission-servers';
  _CURRENT_SERVER_KEY = 'transmission-current-server';

  _list = [];

  constructor() {
    this._load();
  }

  getList() {
    return this._list;
  }

  findById(id) {
    return this._list.find((s) => s.id === id) || null;
  }

  add(values) {
    const validateResult = _validate(values);
    if (!validateResult.success) {
      return validateResult;
    }

    this._list.push(_populate({ id: makeUUID() }, values));

    this._save();

    return new Result(true);
  }

  update(id, values) {
    const server = this.findById(id);
    if (!server) {
      return new Result(false, 'Server not found');
    }
    const validateResult = _validate(values);
    if (!validateResult.success) {
      return validateResult;
    }

    _populate(server, values);
    this._save();
    return new Result(true);
  }

  delete(id) {
    this._list = this._list.filter((s) => s.id !== id);
    this._save();
    return new Result(true);
  }

  getCurrent() {
    const currentId = localStorage.getItem(this._CURRENT_SERVER_KEY);
    if (!currentId) {
      return null;
    }
    return this.findById(currentId);
  }

  setCurrent(server) {
    if (server) {
      localStorage.setItem(this._CURRENT_SERVER_KEY, server.id);
    } else {
      localStorage.removeItem(this._CURRENT_SERVER_KEY);
    }
  }

  _load() {
    try {
      const stored = localStorage.getItem(this._STORAGE_KEY);
      this._list = stored ? JSON.parse(stored) : [];
      return;
    } catch (error) {
      console.error('Failed to load servers:', error);
    }
    this._list = [];
  }

  _save() {
    try {
      localStorage.setItem(this._STORAGE_KEY, JSON.stringify(this._list));
    } catch (error) {
      console.error('Failed to save servers:', error);
    }
  }
}
