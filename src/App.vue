<template>
  <DesignationCrud />
</template>

<script>
import DesignationCrud from './components/DesignationCrud.vue'

export default {
  name: 'App',
  components: {
    DesignationCrud
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
  margin-top: 0;
}
</style>
