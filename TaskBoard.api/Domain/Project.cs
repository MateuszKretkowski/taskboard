namespace TaskBoard.Api.Domain;

public class Project
{
    public const int MaxNameLength = 100;

    public Guid Id {get; private set;}
    public List<ProjectMember> Members {get; private set;}
    public string Name {get; private set;}
    public bool IsArchived {get; private set;}
    public DateTime CreatedAt {get; private set;}

    private Project()
    {
        this.Members = new List<ProjectMember>();
        this.Name = null!;
    }

    public Project(Guid ownerId, string Name, DateTime createdAt)
    {
        this.Id = Guid.CreateVersion7();
        this.Members = new List<ProjectMember>();
        this.Name = NormalizeTitle(Name);
        this.CreatedAt = createdAt;
        this.Members.Add(new ProjectMember(this.Id, ownerId, true));
    }

    public void AddMember(Guid userId, Guid newMemberId)
    {
        if (GetUser(newMemberId) is not null)
        {
            throw new DomainConflictException($"{newMemberId} is already a member of project {Id}.");
        }
        if (GetUser(userId) is null)
        {
            throw new InvalidOperationException($"{userId} is not a member of project {Id}.");
        }
        if (!GetUser(userId)!.IsOwner)
        {
            throw new DomainConflictException($"{userId} is not the owner of project {Id}.");
        }
        Members.Add(new ProjectMember(Id, newMemberId, false));
    }

    public void RemoveMember(Guid userId, Guid newMemberId)
    {
        if (GetUser(newMemberId) is null)
        {
            throw new DomainConflictException($"{newMemberId} is already a member of project {Id}.");
        }
        if (GetUser(userId) is null)
        {
            throw new InvalidOperationException($"{userId} is not a member of project {Id}.");
        }
        if (!GetUser(userId)!.IsOwner)
        {
            throw new DomainConflictException($"{userId} is not the owner of project {Id}.");
        }
        if (GetUser(newMemberId)!.IsOwner)
        {
            throw new DomainConflictException($"{userId} cannot leave project {Id} as its owner.");
        }
        Members.Remove(GetUser(newMemberId)!);
    }

    public ProjectMember? GetUser(Guid id)
    {
        foreach (ProjectMember member in Members)
        {
            if (member.UserId == id)
                return member;
        }
        return null;
    }

    public bool IsOwnedBy(Guid userId) => GetUser(userId) is not null ? GetUser(userId)!.IsOwner : false;

    public void Rename(string newTitle)
    {
        EnsureNotArchived("Cannot rename an archived project.");
        this.Name = NormalizeTitle(newTitle);
    }

    public void Archive(Guid userId)
    {
        if (this.IsArchived)
        {
            throw new DomainConflictException("The project is already archived.");
        }
        if (!IsOwnedBy(userId))
        {
            throw new DomainConflictException("Only the owner can archive or restore the project.");
        }
        this.IsArchived = true;
    }

    public void Restore(Guid userId)
    {
        if (!this.IsArchived)
        {
            throw new DomainConflictException("The project is not archived.");
        }
        if (!IsOwnedBy(userId))
        {
            throw new DomainConflictException("Only the owner can archive or restore the project.");
        }
        this.IsArchived = false;
    }

    public TaskItem CreateTask(string title, DateTime createdAt)
    {
        EnsureNotArchived("Cannot add a task to an archived project.");
        TaskItem task = new TaskItem(title, Id, createdAt);
        return task;
    }

    private void EnsureNotArchived(string message)
    {
        if (IsArchived)
        {
            throw new DomainConflictException(message);
        }
    }

    private static string NormalizeTitle(string title)
    {
        if (string.IsNullOrWhiteSpace(title))
        {
            throw new DomainValidationException("Project name cannot be empty.");
        }
        var trimmed = title.Trim();
        if (trimmed.Length > MaxNameLength)
        {
            throw new DomainValidationException($"Project name cannot be longer than {MaxNameLength} characters.");
        }
        return trimmed;
    }
}