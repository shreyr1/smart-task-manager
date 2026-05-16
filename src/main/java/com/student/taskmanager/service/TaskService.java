package com.student.taskmanager.service;

import com.student.taskmanager.dto.TaskRequest;
import com.student.taskmanager.model.Task;
import com.student.taskmanager.model.User;
import com.student.taskmanager.repository.TaskRepository;
import com.student.taskmanager.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class TaskService {
    @Autowired
    TaskRepository taskRepository;

    @Autowired
    UserRepository userRepository;

    public List<Task> getAllTasks(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("User Not Found"));
        return taskRepository.findByUserOrderByCreatedAtDesc(user);
    }

    public Task createTask(String username, TaskRequest taskRequest) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("User Not Found"));

        Task task = new Task();
        task.setUser(user);
        task.setTitle(taskRequest.getTitle());
        task.setDescription(taskRequest.getDescription());
        task.setPriority(taskRequest.getPriority());
        task.setDueDate(taskRequest.getDueDate());
        task.setCompleted(false);

        return taskRepository.save(task);
    }

    public Task updateTask(Long taskId, TaskRequest taskRequest) {
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Task not found"));

        task.setTitle(taskRequest.getTitle());
        task.setDescription(taskRequest.getDescription());
        task.setPriority(taskRequest.getPriority());
        task.setDueDate(taskRequest.getDueDate());
        task.setCompleted(taskRequest.isCompleted());

        return taskRepository.save(task);
    }

    public void deleteTask(Long taskId) {
        taskRepository.deleteById(taskId);
    }

    public Map<String, Long> getTaskSummary(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("User Not Found"));
        
        List<Task> tasks = taskRepository.findByUserOrderByCreatedAtDesc(user);
        
        Map<String, Long> summary = new HashMap<>();
        summary.put("total", (long) tasks.size());
        summary.put("completed", tasks.stream().filter(Task::isCompleted).count());
        summary.put("pending", tasks.stream().filter(t -> !t.isCompleted()).count());
        
        return summary;
    }
}
