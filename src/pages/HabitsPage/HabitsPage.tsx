import React, { useEffect, useCallback } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

import styles from "./HabitsPage.module.scss";
import Header from "../../components/Header";
import HabitForm from "../../components/HabitForm/HabitForm";
import HabitList from "../../components/HabitList/HabitList";
import { habitsApi } from "../../services/api";
import { useHabits } from "../../context/HabitsContext";

const HabitsPage: React.FC = () => {
  const { habits, dispatch } = useHabits();
  const [loading, setLoading] = React.useState(true);

  const loadHabits = useCallback(async () => {
    try {
      const habitsData = await habitsApi.getHabits();
      dispatch({ type: "SET_HABITS", habits: habitsData });
    } catch (error) {
      console.error("Ошибка загрузки привычек:", error);
    } finally {
      setLoading(false);
    }
  }, [dispatch]);

  useEffect(() => {
    loadHabits();
  }, [loadHabits]);

  const addHabit = async (name: string) => {
    try {
      const newHabit = await habitsApi.addHabit(name);
      dispatch({ type: "ADD_HABIT", name: newHabit.name });
    } catch (error) {
      console.error("Ошибка добавления привычки:", error);
    }
  };

  const markHabit = async (id: number) => {
    try {
      const habit = habits.find((h) => h.id === id);
      if (!habit) return;

      const newProgress = Math.min(habit.progress + 10, 100);

      await habitsApi.updateHabit(id, newProgress);

      dispatch({
        type: "UPDATE_HABIT",
        id,
        progress: newProgress,
      });
    } catch (error) {
      console.error("Ошибка обновления привычки:", error);
    }
  };

  const deleteHabit = async (id: number) => {
    try {
      await habitsApi.deleteHabit(id);
      dispatch({ type: "DELETE_HABIT", id });
    } catch (error) {
      console.error("Ошибка удаления привычки:", error);
    }
  };

  if (loading) {
    return (
      <div className={styles.habitsPage}>
        <Header />
        <div className={styles.loading}>Загрузка...</div>
      </div>
    );
  }

  return (
    <motion.div
      className={styles.habitsPage}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Header />

      <motion.h1
        className={styles.title}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        Ваши привычки
      </motion.h1>

      <p className={styles.description}>
        Отслеживайте свои привычки и достигайте целей!
      </p>

      <HabitForm onAdd={addHabit} />

      <HabitList habits={habits} onMark={markHabit} onDelete={deleteHabit} />

      <NavLink to="/stats" className={styles.statsLink}>
        Посмотреть статистику
      </NavLink>
    </motion.div>
  );
};

export default HabitsPage;
