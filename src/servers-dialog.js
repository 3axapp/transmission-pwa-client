/* @license This file Copyright © Mnemosyne LLC.
   It may be used under GPLv2 (SPDX: GPL-2.0-only), GPLv3 (SPDX: GPL-3.0-only),
   or any future license endorsed by Mnemosyne LLC.
   License text can be found in the licenses/ folder. */

import { createDialogContainer, makeUUID } from './utils.js';

const STORAGE_KEY = 'transmission-servers';
const CURRENT_SERVER_KEY = 'transmission-current-server';

export class ServersDialog extends EventTarget {
  constructor(controller, remote) {
    super();

    this.controller = controller;
    this.remote = remote;
    this.servers = this._loadServers();
    this.editingId = null;

    this.elements = ServersDialog._create();
    this.elements.dismiss.addEventListener('click', () => this._onDismiss());
    this.elements.confirm.addEventListener('click', () => this._onConfirm());
    this.elements.addButton.addEventListener('click', () => this._onAdd());
    this.elements.cancelButton.addEventListener('click', () => this._onCancel());
    this.elements.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this._onConfirm();
    });

    this._renderServers();
    this._updateFormVisibility();
    
    // Show form if no servers exist
    if (this.servers.length === 0) {
      this.elements.form.classList.remove('hidden');
      this.elements.addButton.classList.add('hidden');
    }

    document.body.append(this.elements.root);
    this.elements.nameInput.focus();
  }

  close() {
    if (!this.closed) {
      this.elements.root.remove();
      this.dispatchEvent(new Event('close'));
      for (const key of Object.keys(this)) {
        this[key] = null;
      }
      this.closed = true;
    }
  }

  _loadServers() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error('Failed to load servers:', e);
      return [];
    }
  }

  _saveServers() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.servers));
    } catch (e) {
      console.error('Failed to save servers:', e);
    }
  }

  _getCurrentServerId() {
    return localStorage.getItem(CURRENT_SERVER_KEY);
  }

  _setCurrentServerId(id) {
    if (id) {
      localStorage.setItem(CURRENT_SERVER_KEY, id);
    } else {
      localStorage.removeItem(CURRENT_SERVER_KEY);
    }
  }

  _renderServers() {
    const list = this.elements.serversList;
    list.innerHTML = '';

    if (this.servers.length === 0) {
      const emptyMsg = document.createElement('div');
      emptyMsg.classList.add('servers-empty');
      emptyMsg.textContent = 'No servers configured';
      list.append(emptyMsg);
      return;
    }

    const currentId = this._getCurrentServerId();

    for (const server of this.servers) {
      const item = document.createElement('div');
      item.classList.add('server-item');
      if (server.id === currentId) {
        item.classList.add('current');
      }

      const name = document.createElement('div');
      name.classList.add('server-name');
      name.textContent = server.name;
      item.append(name);

      const address = document.createElement('div');
      address.classList.add('server-address');
      address.textContent = server.address;
      item.append(address);

      const buttons = document.createElement('div');
      buttons.classList.add('server-buttons');

      const editBtn = document.createElement('button');
      editBtn.textContent = 'Edit';
      editBtn.classList.add('server-edit-btn');
      editBtn.addEventListener('click', () => this._onEdit(server.id));
      buttons.append(editBtn);

      const deleteBtn = document.createElement('button');
      deleteBtn.textContent = 'Delete';
      deleteBtn.classList.add('server-delete-btn');
      deleteBtn.addEventListener('click', () => this._onDelete(server.id));
      buttons.append(deleteBtn);

      const selectBtn = document.createElement('button');
      selectBtn.textContent = server.id === currentId ? 'Current' : 'Select';
      selectBtn.classList.add('server-select-btn');
      if (server.id === currentId) {
        selectBtn.disabled = true;
      }
      selectBtn.addEventListener('click', () => this._onSelect(server.id));
      buttons.append(selectBtn);

      item.append(buttons);
      list.append(item);
    }
  }

  _updateFormVisibility() {
    const isEditing = this.editingId !== null;
    const hasServers = this.servers.length > 0;
    
    // Show form if editing or if no servers exist
    this.elements.form.classList.toggle('hidden', !isEditing && hasServers);
    // Hide add button when editing
    this.elements.addButton.classList.toggle('hidden', isEditing);
    // Show cancel button only when editing
    this.elements.cancelButton.classList.toggle('hidden', !isEditing);
    this.elements.confirm.textContent = isEditing ? 'Save' : 'Add';
  }

  _onCancel() {
    this._clearForm();
  }

  _clearForm() {
    this.elements.nameInput.value = '';
    this.elements.addressInput.value = '';
    this.elements.loginInput.value = '';
    this.elements.passwordInput.value = '';
    this.editingId = null;
    this._updateFormVisibility();
  }

  _fillForm(server) {
    this.elements.nameInput.value = server.name || '';
    this.elements.addressInput.value = server.address || '';
    this.elements.loginInput.value = server.login || '';
    this.elements.passwordInput.value = server.password || '';
    this.editingId = server.id;
    this._updateFormVisibility();
  }

  _onAdd() {
    this._clearForm();
    this.elements.nameInput.focus();
  }

  _onEdit(id) {
    const server = this.servers.find((s) => s.id === id);
    if (server) {
      this._fillForm(server);
      this.elements.nameInput.focus();
    }
  }

  _onDelete(id) {
    if (confirm('Are you sure you want to delete this server?')) {
      const currentId = this._getCurrentServerId();
      this.servers = this.servers.filter((s) => s.id !== id);
      this._saveServers();

      if (id === currentId) {
        this._setCurrentServerId(null);
      }

      this._renderServers();
      this._updateFormVisibility();
      if (this.editingId === id) {
        this._clearForm();
      }
    }
  }

  _onSelect(id) {
    const server = this.servers.find((s) => s.id === id);
    if (server) {
      this._setCurrentServerId(id);
      this.remote.setServer(server);
      this._renderServers();
      // Reload page to reconnect with new server
      window.location.reload();
    }
  }

  _onDismiss() {
    this._clearForm();
    this.close();
  }

  _onConfirm() {
    const name = this.elements.nameInput.value.trim();
    const address = this.elements.addressInput.value.trim();
    const login = this.elements.loginInput.value.trim();
    const password = this.elements.passwordInput.value;

    if (!name) {
      alert('Server name is required');
      this.elements.nameInput.focus();
      return;
    }

    if (!address) {
      alert('Server address is required');
      this.elements.addressInput.focus();
      return;
    }

    // Validate URL
    try {
      new URL(address);
    } catch (e) {
      alert('Invalid URL format');
      this.elements.addressInput.focus();
      return;
    }

    const serverData = {
      name,
      address,
      login: login || undefined,
      password: password || undefined,
    };

    if (this.editingId) {
      // Update existing server
      const index = this.servers.findIndex((s) => s.id === this.editingId);
      if (index !== -1) {
        this.servers[index] = { ...this.servers[index], ...serverData };
      }
    } else {
      // Add new server
      const newServer = {
        id: makeUUID(),
        ...serverData,
      };
      this.servers.push(newServer);
    }

    this._saveServers();
    this._renderServers();
    this._clearForm();
  }

  static _create() {
    const elements = createDialogContainer('servers-dialog');
    elements.root.setAttribute('aria-label', 'Manage Servers');
    elements.heading.textContent = 'Manage Servers';
    elements.confirm.textContent = 'Add';

    const serversList = document.createElement('div');
    serversList.classList.add('servers-list');
    elements.workarea.append(serversList);

    const addButton = document.createElement('button');
    addButton.textContent = 'Add Server';
    addButton.classList.add('add-server-button');
    elements.workarea.append(addButton);

    const form = document.createElement('form');
    form.classList.add('server-form');

    const nameLabel = document.createElement('label');
    nameLabel.setAttribute('for', 'server-name');
    nameLabel.textContent = 'Name:';
    form.append(nameLabel);

    const nameInput = document.createElement('input');
    nameInput.setAttribute('type', 'text');
    nameInput.id = 'server-name';
    nameInput.required = true;
    form.append(nameInput);

    const addressLabel = document.createElement('label');
    addressLabel.setAttribute('for', 'server-address');
    addressLabel.textContent = 'Address (URL):';
    form.append(addressLabel);

    const addressInput = document.createElement('input');
    addressInput.setAttribute('type', 'url');
    addressInput.id = 'server-address';
    addressInput.required = true;
    form.append(addressInput);

    const loginLabel = document.createElement('label');
    loginLabel.setAttribute('for', 'server-login');
    loginLabel.textContent = 'Login (optional):';
    form.append(loginLabel);

    const loginInput = document.createElement('input');
    loginInput.setAttribute('type', 'text');
    loginInput.id = 'server-login';
    form.append(loginInput);

    const passwordLabel = document.createElement('label');
    passwordLabel.setAttribute('for', 'server-password');
    passwordLabel.textContent = 'Password (optional):';
    form.append(passwordLabel);

    const passwordInput = document.createElement('input');
    passwordInput.setAttribute('type', 'password');
    passwordInput.id = 'server-password';
    form.append(passwordInput);

    const cancelButton = document.createElement('button');
    cancelButton.textContent = 'Cancel';
    cancelButton.type = 'button';
    cancelButton.classList.add('cancel-server-button');
    cancelButton.classList.add('hidden');
    form.append(cancelButton);

    elements.workarea.append(form);

    elements.serversList = serversList;
    elements.addButton = addButton;
    elements.form = form;
    elements.nameInput = nameInput;
    elements.addressInput = addressInput;
    elements.loginInput = loginInput;
    elements.passwordInput = passwordInput;
    elements.cancelButton = cancelButton;

    return elements;
  }
}
