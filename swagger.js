// swagger.js
// Définition OpenAPI 3.0 de l'API

export const swaggerOptions = {
  openapi: "3.0.0",
  info: {
    title: "API adapi REST",
    version: "1.0.0",
    description: "API REST pour gérer skills, themes, resources et leurs liaisons",
    contact: {
      name: "Support",
      email: "dev@ada.com",
    },
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Serveur développement",
    },
  ],
  components: {
    schemas: {
      Skill: {
        type: "object",
        required: ["name"],
        properties: {
          id: {
            type: "integer",
            example: 1,
          },
          name: {
            type: "string",
            example: "JavaScript",
          },
        },
      },
      Theme: {
        type: "object",
        required: ["name"],
        properties: {
          id: {
            type: "integer",
            example: 1,
          },
          name: {
            type: "string",
            example: "Web Development",
          },
        },
      },
      Resource: {
        type: "object",
        required: ["title", "url", "type"],
        properties: {
          id: {
            type: "integer",
            example: 1,
          },
          title: {
            type: "string",
            example: "JavaScript Guide",
          },
          url: {
            type: "string",
            example: "https://developer.mozilla.org/js",
          },
          description: {
            type: "string",
            example: "Guide complet JavaScript",
            nullable: true,
          },
          type: {
            type: "string",
            enum: ["guide", "video", "exercice", "projet"],
            example: "guide",
          },
          is_ada: {
            type: "boolean",
            example: false,
          },
          theme_id: {
            type: "integer",
            example: 1,
            nullable: true,
          },
        },
      },
      ResourceSkill: {
        type: "object",
        required: ["resource_id", "skill_id"],
        properties: {
          resource_id: {
            type: "integer",
            example: 1,
          },
          skill_id: {
            type: "integer",
            example: 2,
          },
        },
      },
      Error: {
        type: "object",
        properties: {
          error: {
            type: "string",
            example: "Ressource introuvable",
          },
        },
      },
    },
  },
  paths: {
    "/skills": {
      get: {
        tags: ["Skills"],
        summary: "Récupérer toutes les skills",
        responses: {
          200: {
            description: "Liste de toutes les skills",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: {
                    $ref: "#/components/schemas/Skill",
                  },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ["Skills"],
        summary: "Créer une nouvelle skill",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/Skill",
              },
            },
          },
        },
        responses: {
          201: {
            description: "Skill créée",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Skill",
                },
              },
            },
          },
          400: {
            description: "Requête invalide",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Error",
                },
              },
            },
          },
        },
      },
    },
    "/skills/{id}": {
      get: {
        tags: ["Skills"],
        summary: "Récupérer une skill par ID",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "integer",
            },
          },
        ],
        responses: {
          200: {
            description: "Skill trouvée",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Skill",
                },
              },
            },
          },
          404: {
            description: "Skill introuvable",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Error",
                },
              },
            },
          },
        },
      },
      patch: {
        tags: ["Skills"],
        summary: "Mettre à jour une skill",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "integer",
            },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/Skill",
              },
            },
          },
        },
        responses: {
          200: {
            description: "Skill mise à jour",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Skill",
                },
              },
            },
          },
          404: {
            description: "Skill introuvable",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Error",
                },
              },
            },
          },
        },
      },
      delete: {
        tags: ["Skills"],
        summary: "Supprimer une skill",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "integer",
            },
          },
        ],
        responses: {
          204: {
            description: "Skill supprimée",
          },
          404: {
            description: "Skill introuvable",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Error",
                },
              },
            },
          },
        },
      },
    },
    "/themes": {
      get: {
        tags: ["Themes"],
        summary: "Récupérer tous les thèmes",
        responses: {
          200: {
            description: "Liste de tous les thèmes",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: {
                    $ref: "#/components/schemas/Theme",
                  },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ["Themes"],
        summary: "Créer un nouveau thème",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/Theme",
              },
            },
          },
        },
        responses: {
          201: {
            description: "Thème créé",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Theme",
                },
              },
            },
          },
          400: {
            description: "Requête invalide",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Error",
                },
              },
            },
          },
        },
      },
    },
    "/themes/{id}": {
      get: {
        tags: ["Themes"],
        summary: "Récupérer un thème par ID",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "integer",
            },
          },
        ],
        responses: {
          200: {
            description: "Thème trouvé",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Theme",
                },
              },
            },
          },
          404: {
            description: "Thème introuvable",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Error",
                },
              },
            },
          },
        },
      },
      patch: {
        tags: ["Themes"],
        summary: "Mettre à jour un thème",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "integer",
            },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/Theme",
              },
            },
          },
        },
        responses: {
          200: {
            description: "Thème mis à jour",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Theme",
                },
              },
            },
          },
          404: {
            description: "Thème introuvable",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Error",
                },
              },
            },
          },
        },
      },
      delete: {
        tags: ["Themes"],
        summary: "Supprimer un thème",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "integer",
            },
          },
        ],
        responses: {
          204: {
            description: "Thème supprimé",
          },
          404: {
            description: "Thème introuvable",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Error",
                },
              },
            },
          },
        },
      },
    },
    "/resources": {
      get: {
        tags: ["Resources"],
        summary: "Récupérer toutes les ressources",
        responses: {
          200: {
            description: "Liste de toutes les ressources",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: {
                    $ref: "#/components/schemas/Resource",
                  },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ["Resources"],
        summary: "Créer une nouvelle ressource",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/Resource",
              },
            },
          },
        },
        responses: {
          201: {
            description: "Ressource créée",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Resource",
                },
              },
            },
          },
          400: {
            description: "Requête invalide",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Error",
                },
              },
            },
          },
        },
      },
    },
    "/resources/{id}": {
      get: {
        tags: ["Resources"],
        summary: "Récupérer une ressource par ID",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "integer",
            },
          },
        ],
        responses: {
          200: {
            description: "Ressource trouvée",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Resource",
                },
              },
            },
          },
          404: {
            description: "Ressource introuvable",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Error",
                },
              },
            },
          },
        },
      },
      patch: {
        tags: ["Resources"],
        summary: "Mettre à jour une ressource",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "integer",
            },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/Resource",
              },
            },
          },
        },
        responses: {
          200: {
            description: "Ressource mise à jour",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Resource",
                },
              },
            },
          },
          404: {
            description: "Ressource introuvable",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Error",
                },
              },
            },
          },
        },
      },
      delete: {
        tags: ["Resources"],
        summary: "Supprimer une ressource",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "integer",
            },
          },
        ],
        responses: {
          204: {
            description: "Ressource supprimée",
          },
          404: {
            description: "Ressource introuvable",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Error",
                },
              },
            },
          },
        },
      },
    },
    "/resources-skills": {
      get: {
        tags: ["Resources Skills"],
        summary: "Récupérer toutes les liaisons resource-skill",
        responses: {
          200: {
            description: "Liste de toutes les liaisons",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: {
                    $ref: "#/components/schemas/ResourceSkill",
                  },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ["Resources Skills"],
        summary: "Créer une liaison resource-skill",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/ResourceSkill",
              },
            },
          },
        },
        responses: {
          201: {
            description: "Liaison créée",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ResourceSkill",
                },
              },
            },
          },
          400: {
            description: "Requête invalide",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Error",
                },
              },
            },
          },
        },
      },
    },
    "/resources-skills/{resource_id}/{skill_id}": {
      delete: {
        tags: ["Resources Skills"],
        summary: "Supprimer une liaison resource-skill",
        parameters: [
          {
            name: "resource_id",
            in: "path",
            required: true,
            schema: {
              type: "integer",
            },
          },
          {
            name: "skill_id",
            in: "path",
            required: true,
            schema: {
              type: "integer",
            },
          },
        ],
        responses: {
          204: {
            description: "Liaison supprimée",
          },
          404: {
            description: "Liaison introuvable",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Error",
                },
              },
            },
          },
        },
      },
    },
  },
};
