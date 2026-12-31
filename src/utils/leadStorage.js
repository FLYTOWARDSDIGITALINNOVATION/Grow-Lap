const LEADS_API_URL = 'http://localhost:5000/api/leads';
const LEADS_STORAGE_KEY = 'growlap_leads';

export const getLeads = () => {
  try {
    const raw = localStorage.getItem(LEADS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error('Failed to read leads:', err);
    return [];
  }
};

export const getLeadsAsync = async () => {
  try {
    const res = await fetch(LEADS_API_URL);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data)) {
        localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(data));
        return data;
      }
    }
  } catch (err) {
    console.error('Failed to fetch leads from DB, using local cache:', err);
  }
  return getLeads();
};

export const addLead = async (lead) => {
  const localLead = {
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    ...lead,
  };

  try {
    const existing = getLeads();
    localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify([localLead, ...existing]));
  } catch (err) {
    console.error('Failed to cache lead locally:', err);
  }

  try {
    const res = await fetch(LEADS_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
    });
    if (res.ok) {
      const saved = await res.json();
      return saved;
    }
  } catch (err) {
    console.error('Failed to save lead to MongoDB:', err);
  }

  return localLead;
};

export const deleteLead = async (id) => {
  try {
    await fetch(`${LEADS_API_URL}/${id}`, { method: 'DELETE' });
  } catch (err) {
    console.error('Failed to delete lead from MongoDB:', err);
  }

  try {
    const existing = getLeads();
    const updated = existing.filter((item) => (item._id || item.id) !== id);
    localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (err) {
    console.error('Failed to delete local lead:', err);
    return [];
  }
};
