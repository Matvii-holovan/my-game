export { scenes, scenesPool };

const scenes = {
  "devil": {
    "name": "Scene 0",
    "title": "Зустріч з чортом",
    "description": "lorem ipsum dolor sit amet lorem ipsum dolor sit amet.",
    "image": "devil.jpg",
    "eventId": "devil",
    "choices": {
      "yes": {
        "text": "Accept the deal",
        "effects": {},
        "next": "beggar",
      },
      "no": {
        "text": "Decline",
        "effects": {},
        "next": null,
      }
    },},
    
    "beggar": {
      "name": "Scene 1",
      "title": "The Beggar",
      "description": "This is the first scene.",
      "image": "beggar.jpg",
      "eventId": "beggar",
      "choices": {
        "yes": {
          "text": "Give a coin",
          "effects": { "coins": -1 },
          "next": "forest",
        },

        "no": {
          "text": "Refuse",
          "effects": {},
          "next": null,
        }

      },},
      
      "forest": {
        "name": "Scene 3",
        "description": "This is the third scene.",
        "image": "scene3.jpg"
      }
    
  
};  

const scenesPool = ["beggar", "devil", "forest"];