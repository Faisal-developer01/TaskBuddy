package com.taskbuddy.controller;

import com.taskbuddy.model.Task;
import com.taskbuddy.service.TaskService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
@Tag(name = "Tasks", description = "Endpoints for managing tasks")
public class TaskController {
    @Autowired
    private TaskService service;

    @GetMapping
    @Operation(summary = "Get all tasks", description = "Retrieves tasks, optionally filtered by ownerId")
    @ApiResponse(responseCode = "200", description = "Successfully retrieved tasks")
    public List<Task> getTasks(@RequestParam(required = false) String ownerId) {
        if (ownerId != null) {
            return service.getTasksByOwnerId(ownerId);
        }
        return service.getAllTasks();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get task by ID", description = "Retrieves a single task based on the provided ID")
    @ApiResponse(responseCode = "200", description = "Successfully retrieved the task")
    @ApiResponse(responseCode = "404", description = "Task not found")
    public Task getTaskById(
            @Parameter(description = "ID of the task to be retrieved", required = true, example = "60f7b1b3e1b3e1b3e1b3e1b3")
            @PathVariable String id) {
        return service.getTaskById(id).orElseThrow(() -> new RuntimeException("Task not found"));
    }

    @PostMapping
    @Operation(summary = "Create a new task", description = "Adds a new task to the collection")
    @ApiResponse(responseCode = "201", description = "Successfully created the task")
    public Task createTask(@RequestBody Task task) {
        return service.createTask(task);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update an existing task", description = "Updates task details for the given ID")
    @ApiResponse(responseCode = "200", description = "Successfully updated the task")
    public Task updateTask(
            @Parameter(description = "ID of the task to be updated", required = true)
            @PathVariable String id,
            @RequestBody Task task) {
        return service.updateTask(id, task);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a task", description = "Removes a task from the database by ID")
    @ApiResponse(responseCode = "204", description = "Successfully deleted the task")
    public void deleteTask(
            @Parameter(description = "ID of the task to be deleted", required = true)
            @PathVariable String id) {
        service.deleteTask(id);
    }
}
