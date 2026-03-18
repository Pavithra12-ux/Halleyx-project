<template>
  <div class="home">


    <h1 class="title">⚡ Halleyx Dashboard</h1>
    <p class="subtitle">Task Overview</p>

  
    <div class="cards">

      <div class="card total">
        <h2>Total Tasks</h2>
        <p>{{ workflows.length }}</p>
      </div>

      <div class="card completed">
        <h2>Completed</h2>
        <p>{{ completed }}</p>
      </div>

      <div class="card pending">
        <h2>Pending</h2>
        <p>{{ pending }}</p>
      </div>

    </div>
     <<router-link to="/workflows">
  <button class="go-btn">
    🚀 Go to Workflow
  </button>
</router-link>


  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "Home",

  data() {
    return {
      workflows: []
    };
  },

  mounted() {
    this.fetchWorkflows();
  },

  watch: {
    $route() {
      this.fetchWorkflows(); // 🔥 auto refresh
    }
  },

  computed: {
    completed() {
      return this.workflows.filter(w => w.status === "completed").length;
    },
    pending() {
      return this.workflows.filter(w => w.status === "pending").length;
    }
  },

  methods: {
    fetchWorkflows() {
      axios.get("http://localhost:5000/api/workflows")
        .then(res => {
          this.workflows = res.data;
        })
        .catch(err => console.error(err));
    }
  }
};
</script>

<style scoped>
.home {
  text-align: center;
  padding: 50px;
  font-family: Arial;
  background: #f5f7fa;
  min-height: 100vh;
}


.title {
  font-size: 36px;
  color: #202124;
}

.subtitle {
  color: gray;
  margin-bottom: 30px;
}

.cards {
  display: flex;
  justify-content: center;
  gap: 25px;
  flex-wrap: wrap;
}

.card {
  width: 220px;
  padding: 30px;
  border-radius: 15px;
  color: white;
  font-size: 18px;
  transition: 0.3s;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
}

.card:hover {
  transform: translateY(-5px);
}

.total {
  background: #4285f4;
}

.completed {
  background: #34a853;
}

.pending {
  background: #ea4335;
}

.card p {
  font-size: 28px;
  font-weight: bold;
}
.go-btn {
  margin-top: 30px;
  padding: 14px 28px;
  font-size: 16px;
  font-weight: bold;
  border: none;
  border-radius: 30px;
  cursor: pointer;
  color: white;

  background: linear-gradient(135deg, #4facfe, #00f2fe);
  
  transition: all 0.3s ease;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
}


.go-btn:hover {
  transform: translateY(-3px) scale(1.05);
  box-shadow: 0 12px 25px rgba(0, 0, 0, 0.3);
  background: linear-gradient(135deg, #43e97b, #38f9d7);
}

.go-btn:active {
  transform: scale(0.95);
}
</style>