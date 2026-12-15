namespace TaskBoard.Api.Domain;

public class TaskItem 
{
    public const int MaxTitleLength = 200;

    public Guid Id { get; private set; }
    public string Title { get; private set; } = "";
    public TaskItemStatus Status {get; private set;}
    public DateTime CreatedAt {get; private set;}
    public DateTime? CompletedAt {get; private set;}
    public Guid ProjectId {get; private set;}

    internal TaskItem(string title, Guid projectId, DateTime createdAt)
    {
        this.Id = Guid.CreateVersion7();
        this.Title = NormalizeTitle(title);
        this.Status = TaskItemStatus.Todo;
        this.CreatedAt = createdAt;
        this.ProjectId = projectId;
    }

    public void Rename(string newTitle)
    {
        this.Title = NormalizeTitle(newTitle);
    }

    public void Start()
    {
        if (Status != TaskItemStatus.Todo)
        {
            throw new DomainConflictException($"Cannot start a task in state {Status}.");
        }
        this.Status = TaskItemStatus.InProgress;
    }

    public void Complete(DateTime completedAt)
    {
        if (Status != TaskItemStatus.InProgress)
        {
            throw new DomainConflictException($"Cannot complete a task in state {Status}.");
        }
        if (completedAt < CreatedAt)
        {
            throw new ArgumentException("Cannot complete a task before it was created.");
        }
        this.Status = TaskItemStatus.Done;
        this.CompletedAt = completedAt;
    }

    public void Reopen()
    {
        if (Status != TaskItemStatus.Done)
        {
            throw new DomainConflictException($"Cannot reopen a task in state {Status}.");
        }
        this.Status = TaskItemStatus.InProgress;
        this.CompletedAt = null;
    }
    
    public static string NormalizeTitle(string title)
    {
        if (string.IsNullOrWhiteSpace(title))
        {
            throw new DomainValidationException("Task title cannot be empty.");
        }
        string trimmed = title.Trim();
        if (trimmed.Length > MaxTitleLength)
        {
            throw new DomainValidationException($"Task title is too long (max {MaxTitleLength} characters).");
        }
        return trimmed;
    }
}