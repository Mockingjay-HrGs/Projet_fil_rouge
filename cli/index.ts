import { DataStore } from "../storage/DataStore";
import { Task } from "../models/Task";
import { User } from "../models/User";

const taskStore = new DataStore<Task>("tasks.json");
const userStore = new DataStore<User>("users.json");

const [, , resource, action, ...args] = process.argv;

function showHelp() {
    console.log(`
=== CLI Gestion (Projet Fil Rouge) ===

USAGE :
  ts-node cli/index.ts <resource> <action> [args]

RESSOURCES :
  tasks   → Gérer les tâches
  users   → Gérer les utilisateurs

COMMANDES DISPONIBLES :

TÂCHES :
  list                        Affiche toutes les tâches
  create "titre"              Crée une nouvelle tâche
  complete <id>               Marque une tâche comme complétée
  delete <id>                 Supprime une tâche

UTILISATEURS :
  list                        Affiche les utilisateurs
  create "nom" "email"        Crée un utilisateur
`);
}

switch (resource) {
    case "tasks":
        handleTasks(action, args);
        break;
    case "users":
        handleUsers(action, args);
        break;
    default:
        showHelp();
}

/*
   TÂCHES
*/
function handleTasks(action?: string, args: string[] = []) {
    switch (action) {
        case "list": {
            const tasks = taskStore.readAll();
            console.table(tasks);
            break;
        }

        case "create": {
            const title = args[0];
            if (!title) return console.log("Vous devez fournir un titre.");

            const task = taskStore.create({
                title,
                completed: false,
                createdAt: new Date().toISOString(),
            });

            console.log("Tâche créée :", task);
            break;
        }

        case "complete": {
            const id = Number(args[0]);
            if (!id) return console.log("ID invalide.");

            const updated = taskStore.update(id, { completed: true });
            if (!updated) return console.log("Tâche introuvable.");

            console.log("Tâche complétée :", updated);
            break;
        }

        case "delete": {
            const id = Number(args[0]);
            if (!id) return console.log("ID invalide.");

            const deleted = taskStore.delete(id);
            console.log(deleted ? "Tâche supprimée." : "Tâche introuvable.");
            break;
        }

        default:
            showHelp();
    }
}

/*
   UTILISATEURS
*/
function handleUsers(action?: string, args: string[] = []) {
    switch (action) {
        case "list": {
            const users = userStore.readAll();
            console.table(users);
            break;
        }

        case "create": {
            const [name, email] = args;
            if (!name || !email)
                return console.log("Vous devez fournir un nom + email.");

            const user = userStore.create({
                name,
                email,
                createdAt: new Date().toISOString(),
            });

            console.log("Utilisateur créé :", user);
            break;
        }

        default:
            showHelp();
    }
}
