<template>
  <div>
    <h2>Customer Orders</h2>

    <!-- Create Button -->
    <button @click="showForm = true">Create Order</button>

    <!-- Form -->
    <div v-if="showForm" style="border:1px solid black; padding:10px; margin:10px;">
      <h3>Create Order</h3>

      <input v-model="form.firstName" placeholder="First Name" /><br />
      <input v-model="form.lastName" placeholder="Last Name" /><br />
      <input v-model="form.email" placeholder="Email" /><br />

      <select v-model="form.product">
        <option disabled value="">Select Product</option>
        <option>Fiber Internet 300 Mbps</option>
        <option>5G Unlimited Mobile Plan</option>
      </select><br />

      <input type="number" v-model="form.quantity" placeholder="Quantity" /><br />
      <input type="number" v-model="form.unitPrice" placeholder="Unit Price" /><br />

      <p>Total: {{ totalAmount }}</p>

      <button @click="createOrder">Submit</button>
      <button @click="showForm = false">Cancel</button>
    </div>

    <!-- Table -->
    <table border="1" cellpadding="10">
      <tr>
        <th>Name</th>
        <th>Product</th>
        <th>Quantity</th>
        <th>Total</th>
      </tr>

      <tr v-for="(order, index) in orders" :key="index">
        <td>{{ order.firstName }} {{ order.lastName }}</td>
        <td>{{ order.product }}</td>
        <td>{{ order.quantity }}</td>
        <td>{{ order.totalAmount }}</td>
      </tr>
    </table>
  </div>
</template>

<script>
export default {
  data() {
    return {
      showForm: false,
      orders: [],
      form: {
        firstName: "",
        lastName: "",
        email: "",
        product: "",
        quantity: 1,
        unitPrice: 0
      }
    }
  },

  computed: {
    totalAmount() {
      return this.form.quantity * this.form.unitPrice
    }
  },

  methods: {
    createOrder() {
      const newOrder = {
        ...this.form,
        totalAmount: this.totalAmount
      }

      this.orders.push(newOrder)

      this.showForm = false

      // reset form
      this.form = {
        firstName: "",
        lastName: "",
        email: "",
        product: "",
        quantity: 1,
        unitPrice: 0
      }
    }
  }
}
</script>