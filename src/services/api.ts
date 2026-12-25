const API_URL = "http://localhost:3001";

export interface Habit {
  id: number;
  name: string;
  progress: number;
}

export const habitsApi = {
  async getHabits(): Promise<Habit[]> {
    const response = await fetch(`${API_URL}/habits`);
    return response.json();
  },

  async addHabit(name: string): Promise<Habit> {
    const response = await fetch(`${API_URL}/habits`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, progress: 0 }),
    });
    return response.json();
  },

  async updateHabit(id: number, progress: number): Promise<Habit> {
    const response = await fetch(`${API_URL}/habits/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ progress }),
    });
    return response.json();
  },
  async updateHabitName(id: number, name: string): Promise<Habit> {
    const response = await fetch(`${API_URL}/habits/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });

    return response.json();
  },
  async deleteHabit(id: number): Promise<void> {
    await fetch(`${API_URL}/habits/${id}`, {
      method: "DELETE",
    });
  },
};
