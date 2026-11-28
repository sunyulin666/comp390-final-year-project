import json

data_file = 'data/activities.json'

def load_activities(type='list'):
  json_obj = load_activities_json()
  datas = json_obj['datas']
  if type == 'map' or type == 'both':
    ret_map = {}
    for data in datas:
      ret_map[data['id']] = data
    if type == 'map':
      return ret_map
    else:
      return datas, ret_map
  else:
    return datas

def load_activities_json():
  with open(data_file, 'r') as file:
    text = file.read()
    json_obj = json.loads(text)
    return json_obj
  
def save_activities(acts):
  with open(data_file, 'w') as file:
    text = json.dumps(acts, indent=4)
    file.write(text)

def get_act(id):
  acts = load_activities()
  for act in acts:
    if act['id'] == id:
      return act
  return None

def update_act(act):
  actMap = load_activities_json()
  acts = actMap['datas']
  for i in range(len(acts)):
    if acts[i]['id'] == act['id']:
      acts[i] = act

  save_activities(actMap)
