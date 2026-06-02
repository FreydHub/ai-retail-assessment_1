"use client";

import { Zap } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { TASK_CATEGORIES } from "@/lib/survey-constants";

interface Step5TasksProps {
  selectedTasks: string[];
  onSelectedTasksChange: (tasks: string[]) => void;
  tasksOther: Record<string, string>;
  onTasksOtherChange: (others: Record<string, string>) => void;
}

export default function Step5Tasks({
  selectedTasks,
  onSelectedTasksChange,
  tasksOther,
  onTasksOtherChange,
}: Step5TasksProps) {
  const toggleTask = (taskName: string) => {
    if (selectedTasks.includes(taskName)) {
      onSelectedTasksChange(selectedTasks.filter((t) => t !== taskName));
    } else {
      onSelectedTasksChange([...selectedTasks, taskName]);
    }
  };

  const toggleOther = (categoryId: string, checked: boolean) => {
    const key = `${categoryId}-other`;
    if (checked) {
      onSelectedTasksChange([...selectedTasks, key]);
    } else {
      onSelectedTasksChange(selectedTasks.filter((t) => t !== key));
    }
  };

  const handleOtherInputChange = (categoryId: string, value: string) => {
    onTasksOtherChange({ ...tasksOther, [`${categoryId}-other`]: value });
  };

  return (
    <div className="animate-fade-in-up space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <Zap className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-semibold">Болевые задачи</h2>
          <p className="text-sm text-muted-foreground">
            Какие задачи вы хотите решить? (выберите несколько)
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {TASK_CATEGORIES.map((category) => {
          const otherKey = `${category.id}-other`;
          const isOtherChecked = selectedTasks.includes(otherKey);

          return (
            <div key={category.id} className="space-y-3">
              <h3 className="category-header text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                {category.title}
              </h3>
              <div className="space-y-2">
                {category.tasks.map((task) => {
                  const checked = selectedTasks.includes(task);
                  return (
                    <div
                      key={task}
                      className={`p-3 rounded-lg border-2 transition-all cursor-pointer flex items-center gap-3 ${
                        checked
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/30"
                      }`}
                      onClick={() => toggleTask(task)}
                    >
                      <Checkbox
                        checked={checked}
                        onCheckedChange={(val) => {
                          if (val === true) {
                            onSelectedTasksChange([...selectedTasks, task]);
                          } else {
                            onSelectedTasksChange(
                              selectedTasks.filter((t) => t !== task)
                            );
                          }
                        }}
                        onClick={(e) => e.stopPropagation()}
                      />
                      <span className="text-sm">{task}</span>
                    </div>
                  );
                })}

                {/* Другое option */}
                <div
                  className={`p-3 rounded-lg border-2 transition-all cursor-pointer flex items-center gap-3 ${
                    isOtherChecked
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/30"
                  }`}
                  onClick={() => toggleOther(category.id, !isOtherChecked)}
                >
                  <Checkbox
                    checked={isOtherChecked}
                    onCheckedChange={(val) => {
                      toggleOther(category.id, val === true);
                    }}
                    onClick={(e) => e.stopPropagation()}
                  />
                  <span className="text-sm">Другое</span>
                </div>

                {isOtherChecked && (
                  <Input
                    value={tasksOther[otherKey] ?? ""}
                    onChange={(e) =>
                      handleOtherInputChange(category.id, e.target.value)
                    }
                    placeholder="Укажите вашу задачу..."
                    className="mt-1"
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="text-sm text-muted-foreground font-medium">
        Выбрано задач: {selectedTasks.length}
      </div>
    </div>
  );
}
