<template>
  <div class="app">

    <h1 class="title">⚡ Halleyx Workflows</h1>

    <div class="top">
      <input v-model="newWorkflow" placeholder="Enter task..." />
      <button @click="addWorkflow">Add</button>
    </div>

    <div v-for="workflow in workflows" :key="workflow.id" class="item">

    
      <input type="checkbox"
        :checked="workflow.status === 'completed'"
        @change="toggleStatus(workflow)"
      />

    
      <span v-if="editId !== workflow.id"
            :class="{ done: workflow.status === 'completed' }">
        {{ workflow.name }}
      </span>

      <input v-else v-model="editName" />

    
      <div class="actions">

        <button v-if="editId !== workflow.id"
                @click="startEdit(workflow)">✏</button>

        <button v-else
                @click="updateWorkflow(workflow.id)">💾</button>

        <button @click="deleteWorkflow(workflow.id)">🗑</button>

      </div>

    </div>

  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      workflows: [],
      newWorkflow: "",
      editId: null,
      editName: ""
    };
  },

  mounted() {
    this.fetchWorkflows();
  },

  methods: {

    
    fetchWorkflows() {
      axios.get("http://localhost:5000/api/workflows")
        .then(res => {
          this.workflows = res.data;
          console.log("DATA:", res.data); 
        })
        .catch(err => console.error(err));
    },

  
    addWorkflow() {
      if (!this.newWorkflow) return;

      axios.post("http://localhost:5000/api/workflows", {
        name: this.newWorkflow
      }).then(() => {
        this.newWorkflow = "";
        this.fetchWorkflows();
      });
    },

  
    deleteWorkflow(id) {
      axios.delete(`http://localhost:5000/api/workflows/${id}`)
        .then(() => this.fetchWorkflows());
    },

    
    startEdit(workflow) {
      this.editId = workflow.id;
      this.editName = workflow.name;
    },


    updateWorkflow(id) {
      const task = this.workflows.find(w => w.id === id);

      axios.put(`http://localhost:5000/api/workflows/${id}`, {
        name: this.editName,
        status: task.status   
      }).then(() => {
        this.editId = null;
        this.fetchWorkflows();
      });
    },

  
    toggleStatus(workflow) {
      const newStatus =
        workflow.status === "completed" ? "pending" : "completed";

      console.log("OLD:", workflow.status, "NEW:", newStatus); 

      axios.put(`http://localhost:5000/api/workflows/${workflow.id}`, {
        name: workflow.name,
        status: newStatus   
      }).then(() => {
        this.fetchWorkflows(); 
      });
    }

  }
};
</script>

<style scoped>
.app {
  max-width: 650px;
  margin: auto;
  padding: 30px;
  font-family: Arial;
}

.title {
  text-align: center;
  color: #243b55;
}

.top {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.top input {
  flex: 1;
  padding: 10px;
}

.top button {
  padding: 10px;
  background: #243b55;
  color: white;
  border: none;
}

.item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f1f3f4;
  padding: 12px;
  margin-top: 10px;
  border-radius: 8px;
}

.actions button {
  margin-left: 5px;
  border: none;
  background: none;
  cursor: pointer;
  font-size: 16px;
}

.done {
  text-decoration: line-through;
  color: gray;
}
</style>