export type UserRole = "member" | "trainer" | "admin";

export type FitnessGoalType =
  | "fat_loss"
  | "muscle_gain"
  | "endurance"
  | "strength"
  | "mobility";

export type DifficultyLevel = "beginner" | "intermediate" | "advanced";

export type MuscleGroup =
  | "chest"
  | "back"
  | "legs"
  | "shoulders"
  | "arms"
  | "core"
  | "full_body"
  | "cardio";

export type EquipmentType =
  | "barbell"
  | "dumbbell"
  | "kettlebell"
  | "machine"
  | "cable"
  | "bodyweight"
  | "cardio_machine";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  goal: FitnessGoalType;
  experience: DifficultyLevel;
  weightKg: number;
  targetWeightKg: number;
  heightCm: number;
  dailyCalorieTarget: number;
  dailyProteinTarget: number;
  dailyWaterTargetMl: number;
  dailyStepsTarget: number;
  xp: number;
  level: number;
  streakDays: number;
  membershipTier: "Starter" | "Pro" | "Elite AI";
  membershipExpiry: string;
  gymCheckedIn: boolean;
}

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  equipment: EquipmentType;
  difficulty: DifficultyLevel;
  category: "Strength" | "Hypertrophy" | "HIIT" | "Mobility" | "Cardio";
  caloriesPerMin: number;
  instructions: string[];
  formCues: string[];
  videoThumbnail: string;
  defaultSets: number;
  defaultReps: string;
  defaultRestSec: number;
}

export interface WorkoutExerciseItem {
  instanceId: string;
  exerciseId: string;
  sets: number;
  reps: string;
  restSec: number;
  weightKg?: number;
}

export interface WorkoutRoutine {
  id: string;
  title: string;
  category: string;
  difficulty: DifficultyLevel;
  durationMin: number;
  estimatedCalories: number;
  exercises: WorkoutExerciseItem[];
  isCustom?: boolean;
  lastCompleted?: string;
}

export interface FoodItem {
  id: string;
  name: string;
  serving: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  tags: ("high-protein" | "vegan" | "keto" | "gluten-free" | "balanced")[];
}

export type MealType = "breakfast" | "lunch" | "dinner" | "snack";

export interface LoggedMeal {
  id: string;
  mealType: MealType;
  foodId?: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  time: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  frequency: "daily" | "weekly" | "monthly";
  metric: string;
  target: number;
  progress: number;
  xpReward: number;
  participantsCount: number;
  joined: boolean;
  endsIn: string;
  badgeName: string;
}

export interface Trainer {
  id: string;
  name: string;
  title: string;
  specialties: string[];
  certifications: string[];
  experienceYears: number;
  rating: number;
  reviewsCount: number;
  hourlyRate: number;
  modes: ("online" | "offline")[];
  avatar: string;
  bio: string;
  availableSlots: string[];
  verified: boolean;
}

export interface TrainerBooking {
  id: string;
  trainerId: string;
  trainerName: string;
  memberName: string;
  date: string;
  slot: string;
  mode: "online" | "offline";
  status: "upcoming" | "completed" | "cancelled";
  price: number;
}

export interface ProgressEntry {
  id: string;
  date: string;
  weightKg: number;
  bodyFatPct: number;
  waistCm: number;
  chestCm: number;
  armCm: number;
  benchPress1RM: number;
  squat1RM: number;
}

export interface GymEquipment {
  id: string;
  name: string;
  zone: "Free Weights" | "Machines" | "Cardio" | "Functional";
  status: "available" | "occupied" | "maintenance";
  lastUpdated: string;
  reportedBy?: string;
  maintenanceNote?: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  time: string;
  type: "workout" | "trainer" | "meal" | "challenge";
  completed: boolean;
  routineId?: string;
}

export interface CommunityPost {
  id: string;
  authorName: string;
  authorRole: string;
  authorAvatar: string;
  group: string;
  content: string;
  achievementBadge?: string;
  imageUrl?: string;
  likes: number;
  likedByMe: boolean;
  comments: { id: string; author: string; text: string; time: string }[];
  createdAt: string;
  reported?: boolean;
}

export interface AIChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  suggestedAction?: {
    type: "workout" | "meal";
    title: string;
    summary: string;
  };
}
