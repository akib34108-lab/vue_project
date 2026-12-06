<template>
    <div>
        <nav>
            <router-link to="/">Home</router-link> |
            <router-link to="/designation">Designation</router-link> |
            <router-link to="/department">Departments</router-link>
        </nav>

        <hr>

        <router-view />
    </div>
</template>