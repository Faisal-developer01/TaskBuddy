package com.taskbuddy.model;

import io.swagger.v3.oas.annotations.media.Schema;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;
import java.util.Map;

@Document(collection = "tasks")
public class Task {
    @Id
    @Schema(description = "Unique identifier of the task", example = "60f7b1b3e1b3e1b3e1b3e1b3")
    private String id;

    @Schema(description = "Title of the task", example = "Buy groceries")
    private String title;

    @Schema(description = "Detailed description of the task", example = "Milk, Eggs, Bread")
    private String description;

    @Schema(description = "Priority level of the task", example = "High", allowableValues = {"Low", "Medium", "High"})
    private String priority;

    @Schema(description = "Current status of the task", example = "To Do", allowableValues = {"To Do", "In Progress", "Completed"})
    private String status;

    @Schema(description = "Category of the task", example = "Personal")
    private String category;

    @Schema(description = "Due date of the task", example = "2024-12-31")
    private String dueDate;

    @Schema(description = "ID of the user who owns the task", example = "60f7b1b3e1b3e1b3e1b3e1b3")
    private String ownerId;

    @Schema(description = "List of users with whom the task is shared")
    private List<Map<String, Object>> sharedWith;

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getPriority() { return priority; }
    public void setPriority(String priority) { this.priority = priority; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getDueDate() { return dueDate; }
    public void setDueDate(String dueDate) { this.dueDate = dueDate; }

    public String getOwnerId() { return ownerId; }
    public void setOwnerId(String ownerId) { this.ownerId = ownerId; }

    public List<Map<String, Object>> getSharedWith() { return sharedWith; }
    public void setSharedWith(List<Map<String, Object>> sharedWith) { this.sharedWith = sharedWith; }
}
