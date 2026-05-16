package com.student.taskmanager.repository;

import com.student.taskmanager.model.Task;
import com.student.taskmanager.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByUserOrderByCreatedAtDesc(User user);
    List<Task> findByUserAndTitleContainingIgnoreCase(User user, String title);
    List<Task> findByUserAndCompleted(User user, boolean completed);
    List<Task> findByUserAndPriority(User user, String priority);
}
