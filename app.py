from flask import Flask, render_template, request,jsonify

from services.llm_service import generate_plan
from agent.executor import execute_plan 
#from agent.planner import create_plan
app=Flask(__name__)
@app.route('/')
def home():
    return render_template('index.html')

@app.route('/start-agent', methods=['POST'])
def start_agent():
    data = request.json
    user_goal = data.get('goal')

   # ai_response = generate_response(user_goal)
    
    
    plan_text = generate_plan(user_goal)
    #plan=create_plan(user_goal)
    execution_results= execute_plan(plan_text)

    return jsonify({
       #"message": ai_response,
       "goal":user_goal,
       "plan":plan_text,
       "execution":execution_results
    })
if __name__=='__main__':
    app.run(debug=True)