// Data layer for the robots list.
// - If REACT_APP_API_URL is set (e.g. http://localhost:5050), it talks to the Express + MongoDB back end.
// - Otherwise (the live demo on GitHub Pages) it keeps data in the browser's localStorage.
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL;
const STORAGE_KEY = "robots";

const robotImage = (name) => `https://robohash.org/${encodeURIComponent(name)}.png?size=300x300`;

const SAMPLE_ROBOTS = [
  { _id: "1", name: "Atlas", title: "Heavy-duty assembly robot for car factories", image: robotImage("Atlas") },
  { _id: "2", name: "Nova", title: "Warehouse picker that sorts 1,000 parcels an hour", image: robotImage("Nova") },
  { _id: "3", name: "Bolt", title: "Welding arm with millimetre precision", image: robotImage("Bolt") },
  { _id: "4", name: "Echo", title: "Customer-service robot for shops and hotels", image: robotImage("Echo") },
];

const readLocal = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) return JSON.parse(saved);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_ROBOTS));
  return SAMPLE_ROBOTS;
};

export const getRobots = async () => {
  if (API_URL) return (await axios.get(`${API_URL}/robots`)).data;
  return readLocal();
};

export const getRobot = async (id) => {
  if (API_URL) return (await axios.get(`${API_URL}/robots/${id}`)).data;
  return readLocal().find((r) => r._id === id) || null;
};

export const addRobot = async (robot) => {
  if (API_URL) return (await axios.post(`${API_URL}/robots`, robot)).data;
  const newRobot = { ...robot, image: robot.image || robotImage(robot.name), _id: String(Date.now()) };
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...readLocal(), newRobot]));
  return newRobot;
};

export { robotImage };
