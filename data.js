var APP_DATA = {
  "scenes": [
    {
      "id": "0-stair",
      "name": "stair",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3911794189911848
      },
      "linkHotspots": [
        {
          "yaw": 0.06686136492124461,
          "pitch": -0.33238374363135925,
          "rotation": 0,
          "target": "3-first-floor-corridor"
        },
        {
          "yaw": -0.5308228657652876,
          "pitch": -0.005774567002562847,
          "rotation": 4.71238898038469,
          "target": "1-living-and-dine"
        },
        {
          "yaw": -0.27828611464063435,
          "pitch": -0.26009444018260375,
          "rotation": 0,
          "target": "2-kitchen"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-living-and-dine",
      "name": "LIVING AND DINE",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.7258762165776105,
        "pitch": -0.004084644873504573,
        "fov": 1.3911794189911848
      },
      "linkHotspots": [
        {
          "yaw": 2.208643277706675,
          "pitch": -0.17407517504960524,
          "rotation": 4.71238898038469,
          "target": "0-stair"
        },
        {
          "yaw": 0.8047162632495031,
          "pitch": -0.16900708464261527,
          "rotation": 1.5707963267948966,
          "target": "2-kitchen"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-kitchen",
      "name": "kitchen",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.6649135803878945,
          "pitch": 0.041010425502971515,
          "rotation": 0,
          "target": "0-stair"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-first-floor-corridor",
      "name": "FIRST FLOOR CORRIDOR",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.9041525248733464,
        "pitch": 0.2752600989447842,
        "fov": 1.3911794189911848
      },
      "linkHotspots": [
        {
          "yaw": 1.6023069239632237,
          "pitch": -0.10406673536167865,
          "rotation": 1.5707963267948966,
          "target": "7-wash-room"
        },
        {
          "yaw": 0.39105194552549705,
          "pitch": 0.09837092403102687,
          "rotation": 0,
          "target": "6-bedroom-3"
        },
        {
          "yaw": -0.6615821364696295,
          "pitch": 0.09802348403912475,
          "rotation": 0,
          "target": "5-bedroom-2"
        },
        {
          "yaw": -1.3190553134386036,
          "pitch": 0.10912557153067759,
          "rotation": 0,
          "target": "4-bedroom-1"
        },
        {
          "yaw": 3.0751899502080526,
          "pitch": 0.3714610379193868,
          "rotation": 1.5707963267948966,
          "target": "0-stair"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-bedroom-1",
      "name": "BEDROOM 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3911794189911848
      },
      "linkHotspots": [
        {
          "yaw": -1.5927486976514267,
          "pitch": 0.042306863607581846,
          "rotation": 0,
          "target": "3-first-floor-corridor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-bedroom-2",
      "name": "BEDROOM 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.7637378670755375,
        "pitch": 0.25119989609819626,
        "fov": 1.3911794189911848
      },
      "linkHotspots": [
        {
          "yaw": 2.2989824403728356,
          "pitch": 0.0514678858158053,
          "rotation": 0,
          "target": "3-first-floor-corridor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-bedroom-3",
      "name": "BEDROOM 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 2.9252914215936716,
        "pitch": 0.3440719424798182,
        "fov": 1.3911794189911848
      },
      "linkHotspots": [
        {
          "yaw": -2.3698806984850265,
          "pitch": 0.17879806195499448,
          "rotation": 0,
          "target": "3-first-floor-corridor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-wash-room",
      "name": "wash room",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3911794189911848
      },
      "linkHotspots": [
        {
          "yaw": 1.8228815404105765,
          "pitch": -0.16363342534102188,
          "rotation": 1.5707963267948966,
          "target": "3-first-floor-corridor"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
