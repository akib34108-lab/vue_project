<template>
  <main class="container py-4">
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
      <div>
        <h1 class="h2 mb-1">Designations</h1>
        <p class="text-body-secondary mb-0">Manage staff designations.</p>
      </div>
      <button class="btn btn-primary" type="button" @click="startCreate">
        Add designation
      </button>
    </div>

    <div v-if="notice" class="alert alert-success" role="status">{{ notice }}</div>
    <div v-if="error" class="alert alert-danger" role="alert">{{ error }}</div>

    <section v-if="showForm" class="card mb-4">
      <div class="card-body">
        <h2 class="h5 mb-3">{{ form.id ? 'Edit designation' : 'Add designation' }}</h2>
        <form @submit.prevent="saveDesignation">
          <div class="mb-3">
            <label class="form-label" for="designation-name">Name</label>
            <input
              id="designation-name"
              v-model.trim="form.desig_name"
              class="form-control"
              type="text"
              maxlength="150"
              required
            >
          </div>
          <div class="mb-3">
            <label class="form-label" for="designation-description">Description</label>
            <textarea
              id="designation-description"
              v-model.trim="form.desig_des"
              class="form-control"
              rows="3"
            ></textarea>
          </div>
          <div class="d-flex gap-2">
            <button class="btn btn-primary" type="submit" :disabled="saving">
              {{ saving ? 'Saving…' : 'Save' }}
            </button>
            <button class="btn btn-outline-secondary" type="button" @click="cancelForm">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </section>

    <div v-if="loading" class="text-body-secondary py-4" role="status">
      Loading designations…
    </div>
    <div v-else class="table-responsive">
      <table class="table table-striped table-hover align-middle">
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Name</th>
            <th scope="col">Description</th>
            <th scope="col">Status</th>
            <th scope="col" class="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="designations.length === 0">
            <td colspan="5" class="text-center text-body-secondary py-4">
              No designations found.
            </td>
          </tr>
          <tr v-for="designation in designations" :key="designation.id">
            <td>{{ designation.id }}</td>
            <td>{{ designation.desig_name }}</td>
            <td>{{ designation.desig_des }}</td>
            <td>{{ designation.status }}</td>
            <td class="text-end text-nowrap">
              <button
                class="btn btn-sm btn-outline-primary me-2"
                type="button"
                @click="startEdit(designation)"
              >
                Edit
              </button>
              <button
                class="btn btn-sm btn-outline-danger"
                type="button"
                :disabled="deletingId === designation.id"
                @click="deleteDesignation(designation)"
              >
                {{ deletingId === designation.id ? 'Deleting…' : 'Delete' }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </main>
</template>

<script>
const API_BASE_URL = 'http://localhost/hms_api'

function emptyForm() {
  return {
    id: null,
    desig_name: '',
    desig_des: ''
  }
}

async function requestJson(endpoint, options) {
  const response = await fetch(`${API_BASE_URL}/${endpoint}`, options)
  const payload = await response.json()

  if (!response.ok || (payload.message && payload.message.startsWith('Failed'))) {
    throw new Error(payload.message || `Request failed (${response.status})`)
  }

  return payload
}

export default {
  name: 'DesignationCrud',
  data() {
    return {
      designations: [],
      form: emptyForm(),
      showForm: false,
      loading: false,
      saving: false,
      deletingId: null,
      error: '',
      notice: ''
    }
  },
  mounted() {
    this.loadDesignations()
  },
  methods: {
    async loadDesignations() {
      this.loading = true
      this.error = ''

      try {
        const data = await requestJson('designation.php')
        if (!Array.isArray(data)) {
          throw new Error('The designation list response was not an array.')
        }
        this.designations = data
      } catch (error) {
        this.error = `Could not load designations: ${error.message}`
      } finally {
        this.loading = false
      }
    },
    startCreate() {
      this.notice = ''
      this.error = ''
      this.form = emptyForm()
      this.showForm = true
    },
    startEdit(designation) {
      this.notice = ''
      this.error = ''
      this.form = {
        id: designation.id,
        desig_name: designation.desig_name || '',
        desig_des: designation.desig_des || ''
      }
      this.showForm = true
    },
    cancelForm() {
      this.showForm = false
      this.form = emptyForm()
    },
    async saveDesignation() {
      this.saving = true
      this.error = ''
      this.notice = ''

      try {
        const payload = {
          desig_name: this.form.desig_name,
          desig_des: this.form.desig_des
        }
        if (this.form.id) {
          payload.id = this.form.id
        }

        const result = await requestJson('designation_add.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        })

        this.notice = result.message || 'Designation saved.'
        this.cancelForm()
        await this.loadDesignations()
      } catch (error) {
        this.error = `Could not save designation: ${error.message}`
      } finally {
        this.saving = false
      }
    },
    async deleteDesignation(designation) {
      if (!window.confirm(`Delete "${designation.desig_name}"?`)) {
        return
      }

      this.deletingId = designation.id
      this.error = ''
      this.notice = ''

      try {
        const result = await requestJson('designation_delete.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: designation.id })
        })

        this.notice = result.message || 'Designation deleted.'
        await this.loadDesignations()
      } catch (error) {
        this.error = `Could not delete designation: ${error.message}`
      } finally {
        this.deletingId = null
      }
    }
  }
}
</script>
