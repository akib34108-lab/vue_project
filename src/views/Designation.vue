
<script setup>
import { ref } from 'vue'

const showForm = ref(false)
const designationName = ref('')
const successMessage = ref('')
const isEdit = ref(false)
const editId = ref(null)

const designations = ref([
    { id: 1, name: 'Manager' },
    { id: 2, name: 'Developer' },
    { id: 3, name: 'Accountant' }
])

// Show Add Form
const addDesignation = () => {
    showForm.value = true
    isEdit.value = false
    editId.value = null
    designationName.value = ''
}

// Hide Form
const cancelForm = () => {
    showForm.value = false
    designationName.value = ''
    isEdit.value = false
    editId.value = null
}

// Edit Designation
const editDesignation = (item) => {
    isEdit.value = true
    editId.value = item.id
    designationName.value = item.name
    showForm.value = true
}

// Save or Update Designation
const saveDesignation = () => {
    if (!designationName.value.trim()) {
        alert('Please enter designation name')
        return
    }

    if (isEdit.value) {
        const index = designations.value.findIndex(
            item => item.id === editId.value
        )

        if (index !== -1) {
            designations.value[index].name = designationName.value.trim()
        }

        successMessage.value = 'Designation updated successfully!'
    } else {
        const newDesignation = {
            id: Date.now(),
            name: designationName.value.trim()
        }

        designations.value.push(newDesignation)

        successMessage.value = 'Designation added successfully!'
    }

    // Reset Form
    designationName.value = ''
    isEdit.value = false
    editId.value = null
    showForm.value = false
}

// Delete Designation
const deleteDesignation = (id) => {
    const confirmDelete = confirm(
        'Are you sure you want to delete this designation?'
    )

    if (confirmDelete) {
        designations.value = designations.value.filter(
            item => item.id !== id
        )

        successMessage.value = 'Designation deleted successfully!'
    }
}
</script>

<template>
    <div class="container mt-4">

        <!-- Success Message -->
        <div
            v-if="successMessage"
            class="alert alert-success alert-dismissible"
        >
            {{ successMessage }}

            <button
                type="button"
                class="btn-close"
                @click="successMessage = ''"
            ></button>
        </div>

        <!-- Add / Edit Designation Form -->
        <div v-if="showForm" class="card shadow-sm mb-4">

            <div class="card-header">
                <h5 class="mb-0">
                    {{ isEdit ? 'Edit Designation' : 'Add Designation' }}
                </h5>
            </div>

            <div class="card-body">

                <div class="mb-3">
                    <label class="form-label">Designation Name</label>

                    <input
                        type="text"
                        class="form-control"
                        v-model="designationName"
                        placeholder="Enter designation name"
                    >
                </div>

                <button
                    class="btn btn-primary me-2"
                    @click="saveDesignation"
                >
                    {{ isEdit ? 'Update' : 'Save' }}
                </button>

                <button
                    class="btn btn-secondary"
                    @click="cancelForm"
                >
                    Cancel
                </button>

            </div>
        </div>

        <!-- Designation List -->
        <div class="card shadow-sm">

            <div class="card-header d-flex justify-content-between align-items-center">

                <h5 class="mb-0">Designation List</h5>

                <button
                    class="btn btn-primary"
                    @click="addDesignation"
                >
                    + Add Designation
                </button>

            </div>

            <div class="card-body">

                <table class="table table-bordered table-hover">

                    <thead class="table-light">
                        <tr>
                            <th width="10%">SL</th>
                            <th>Designation Name</th>
                            <th width="20%">Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        <tr
                            v-for="(item, index) in designations"
                            :key="item.id"
                        >
                            <td>{{ index + 1 }}</td>

                            <td>{{ item.name }}</td>

                            <td>
                                <button
                                    class="btn btn-sm btn-warning me-2"
                                    @click="editDesignation(item)"
                                >
                                    Edit
                                </button>

                                <button
                                    class="btn btn-sm btn-danger"
                                    @click="deleteDesignation(item.id)"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>

                        <tr v-if="designations.length === 0">
                            <td colspan="3" class="text-center">
                                No designation found
                            </td>
                        </tr>

                    </tbody>

                </table>

            </div>
        </div>

    </div>
</template>
