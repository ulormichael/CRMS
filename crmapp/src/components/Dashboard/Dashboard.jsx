import React, { useEffect, useState } from "react";
import axios from 'axios';
import "./Dashboard.css";

function Dashboard() {
  const [leads, setLeads] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [newLead, setNewLead] = useState({ name: '', email: '' });
  const [newCustomer, setNewCustomer] = useState({ name: '', email: '' });

  useEffect(() => {
    fetchLeads();
    fetchCustomers();
  }, []);

  const fetchLeads = async () => {
    const res = await axios.get('http://localhost:5000/api/leads');
    setLeads(res.data);
  };

  const fetchCustomers = async () => {
    const res = await axios.get('http://localhost:5000/api/customers');
    setCustomers(res.data);
  };

  const sendMessage = (name) => {
    alert(`Message sent to ${name}`);
  };

  const handleAddLead = async (e) => {
    e.preventDefault();
    const res = await axios.post('http://localhost:5000/api/leads', newLead);
    setLeads([...leads, res.data]);
    setNewLead({ name: '', email: '' });
  };

  const handleAddCustomer = async (e) => {
    e.preventDefault();
    const res = await axios.post('http://localhost:5000/api/customers', newCustomer);
    setCustomers([...customers, res.data]);
    setNewCustomer({ name: '', email: '' });
  };

  return (
    <div className="dashboard">
      <h1 className="dashboard-title">Welcome to CRM dashboard</h1>

      <div className="grid">
        {/* Leads Section */}
        <div className="card">
          <h2>Leads</h2>
          <form onSubmit={handleAddLead} className="form">
            <input
              type="text"
              placeholder="Name"
              value={newLead.name}
              onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={newLead.email}
              onChange={(e) => setNewLead({ ...newLead, email: e.target.value })}
              required
            />
            <button type="submit" className="btn blue">Add Lead</button>
          </form>
          <ul className="list">
            {leads.map((lead) => (
              <li key={lead._id} className="list-item">
                <div>
                  <p className="name">{lead.name}</p>
                  <p className="email">{lead.email}</p>
                </div>
                <button onClick={() => sendMessage(lead.name)} className="btn blue small">Message</button>
              </li>
            ))}
          </ul>
        </div>

        {/* Customers Section */}
        <div className="card">
          <h2>Customers</h2>
          <form onSubmit={handleAddCustomer} className="form">
            <input
              type="text"
              placeholder="Name"
              value={newCustomer.name}
              onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={newCustomer.email}
              onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })}
              required
            />
            <button type="submit" className="btn green">Add Customer</button>
          </form>
          <ul className="list">
            {customers.map((customer) => (
              <li key={customer._id} className="list-item">
                <div>
                  <p className="name">{customer.name}</p>
                  <p className="email">{customer.email}</p>
                </div>
                <button onClick={() => sendMessage(customer.name)} className="btn green small">Message</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
// Note: Ensure that the backend API endpoints are correctly set up to handle the requests made in this component.