def execute_plan(plan_text):
    steps = plan_text.split("\n")
    cleaned_steps = []

    for step in steps:
        step = step.strip()

        if step == "":
            continue

        if "." in step:
            step = step.split(".", 1)[1].strip()

        cleaned_steps.append(step)

    results = []

    for step in cleaned_steps:
        result = f"Executing: {step}"
        print(result)
        results.append(result)

    return results