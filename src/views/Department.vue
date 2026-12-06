<script setup>
    import { ref } from 'vue'

    const departmentName = ref('')
    const showForm = ref(false)
    const successMessage = ref('')
    const isEdit = ref(false)
    const editId = ref('')

    const departments = ref([
        { id: 1, name: 'Electrical' },
        { id: 2, name: 'Mechanical' },
        { id: 3, name: 'Engineering' }
        ])

    const addDepartment = () => {
        showForm.value = true
        departmentName.value = ''
        isEdit.value = false
        editId.value = ''
    }

    const cancelForm = () => {
        showForm.value = false
        departmentName.value = ''
        isEdit.value = false
    }

    const editDepartment = (item) => {
        isEdit.value = true
        editId.value = item.id
        showForm.value = true
        departmentName.value = item.name 
    }

    const saveDepartment = () => {
        if(!departmentName.value.trim()) {
            alert('Please enter department name')
            return
        }

        if (isEdit.value) {
        const index = departments.value.findIndex(
            item => item.id === editId.value
        )

        if (index !== -1) {
            departments.value[index].name = departmentName.value.trim()
        }

        successMessage.value = 'Department updated successfully!'
        } else {
            const newDepartment = {
                id: Date.now(),
                name: departmentName.value.trim()
            }

            departments.value.push(newDepartment)

            successMessage.value = 'Department added successfully!'
        }
        departmentName.value = ''
        isEdit.value = false
        editId.value = null
        showForm.value = false
    }

    const deleteDepartment = (id) => {
        const confirmDelete = confirm(
            'Are you sure you want to delete this department?'
        )

        if (confirmDelete) {
            departments.value = departments.value.filter(
                item => item.id !== id
            )

            successMessage.value = 'Department deleted successfully!'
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

        <!-- Add / Edit department Form -->
        <div v-if="showForm" class="card shadow-sm mb-4">

            <div class="card-header">
                <h5 class="mb-0">
                    {{ isEdit ? 'Edit department' : 'Add department' }}
                </h5>
            </div>

            <div class="card-body">

                <div class="mb-3">
                    <label class="form-label">department Name</label>

                    <input
                        type="text"
                        class="form-control"
                        v-model="departmentName"
                        placeholder="Enter department name"
                    >
                </div>

                <button
                    class="btn btn-primary me-2"
                    @click="saveDepartment"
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

        <!-- department List -->
        <div class="card shadow-sm">

            <div class="card-header d-flex justify-content-between align-items-center">

                <h5 class="mb-0">department List</h5>

                <button
                    class="btn btn-primary"
                    @click="addDepartment"
                >
                    + Add department
                </button>

            </div>

            <div class="card-body">

                <table class="table table-bordered table-hover">

                    <thead class="table-light">
                        <tr>
                            <th width="10%">SL</th>
                            <th>department Name</th>
                            <th width="20%">Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        <tr
                            v-for="(item, index) in departments"
                            :key="item.id"
                        >
                            <td>{{ index + 1 }}</td>

                            <td>{{ item.name }}</td>

                            <td>
                                <button
                                    class="btn btn-sm btn-warning me-2"
                                    @click="editDepartment(item)"
                                >
                                    Edit
                                </button>

                                <button
                                    class="btn btn-sm btn-danger"
                                    @click="deleteDepartment(item.id)"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>

                        <tr v-if="departments.length === 0">
                            <td colspan="3" class="text-center">
                                No department found
                            </td>
                        </tr>

                    </tbody>

                </table>

            </div>
        </div>

    </div>
</template>