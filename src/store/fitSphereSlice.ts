import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  UserRole,
  UserProfile,
  WorkoutRoutine,
  LoggedMeal,
  Challenge,
  TrainerBooking,
  GymEquipment,
  CalendarEvent,
  CommunityPost,
  AIChatMessage,
  MealType,
} from "@/types";
import {
  DEMO_USERS,
  INITIAL_ROUTINES,
  INITIAL_MEALS,
  INITIAL_CHALLENGES,
  INITIAL_BOOKINGS,
  INITIAL_EQUIPMENT,
  INITIAL_CALENDAR_EVENTS,
  INITIAL_POSTS,
  INITIAL_AI_MESSAGES,
} from "@/data/mockData";

export interface FitSphereState {
  currentRole: UserRole;
  user: UserProfile;
  routines: WorkoutRoutine[];
  completedWorkoutsCount: number;
  dailyCaloriesBurned: number;
  dailySteps: number;
  waterMl: number;
  sleepHours: number;
  meals: LoggedMeal[];
  challenges: Challenge[];
  bookings: TrainerBooking[];
  equipment: GymEquipment[];
  calendarEvents: CalendarEvent[];
  posts: CommunityPost[];
  aiMessages: AIChatMessage[];
  gymOccupancy: number;
  gymCapacity: number;
}

const initialState: FitSphereState = {
  currentRole: "member",
  user: DEMO_USERS.member,
  routines: INITIAL_ROUTINES,
  completedWorkoutsCount: 18,
  dailyCaloriesBurned: 540,
  dailySteps: 8420,
  waterMl: 2250,
  sleepHours: 7.5,
  meals: INITIAL_MEALS,
  challenges: INITIAL_CHALLENGES,
  bookings: INITIAL_BOOKINGS,
  equipment: INITIAL_EQUIPMENT,
  calendarEvents: INITIAL_CALENDAR_EVENTS,
  posts: INITIAL_POSTS,
  aiMessages: INITIAL_AI_MESSAGES,
  gymOccupancy: 46,
  gymCapacity: 120,
};

const fitSphereSlice = createSlice({
  name: "fitSphere",
  initialState,
  reducers: {
    switchRole(state, action: PayloadAction<UserRole>) {
      state.currentRole = action.payload;
      state.user = DEMO_USERS[action.payload];
    },
    addWater(state, action: PayloadAction<number>) {
      state.waterMl = Math.max(0, state.waterMl + action.payload);
      if (action.payload > 0) {
        state.user.xp += 10;
      }
    },
    addSteps(state, action: PayloadAction<number>) {
      state.dailySteps = Math.max(0, state.dailySteps + action.payload);
    },
    logMeal(
      state,
      action: PayloadAction<{
        mealType: MealType;
        name: string;
        calories: number;
        protein: number;
        carbs: number;
        fat: number;
      }>
    ) {
      const now = new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      });
      state.meals.unshift({
        id: `ml-${Date.now()}`,
        ...action.payload,
        time: now,
      });
      state.user.xp += 25;
    },
    removeMeal(state, action: PayloadAction<string>) {
      state.meals = state.meals.filter((m) => m.id !== action.payload);
    },
    saveRoutine(state, action: PayloadAction<WorkoutRoutine>) {
      const idx = state.routines.findIndex((r) => r.id === action.payload.id);
      if (idx >= 0) {
        state.routines[idx] = action.payload;
      } else {
        state.routines.unshift(action.payload);
      }
      state.user.xp += 50;
    },
    completeWorkout(
      state,
      action: PayloadAction<{ routineId: string; calories: number }>
    ) {
      state.completedWorkoutsCount += 1;
      state.dailyCaloriesBurned += action.payload.calories;
      state.user.xp += 150;
      const rt = state.routines.find((r) => r.id === action.payload.routineId);
      if (rt) {
        rt.lastCompleted = "Just now";
      }
    },
    toggleChallengeJoin(state, action: PayloadAction<string>) {
      const ch = state.challenges.find((c) => c.id === action.payload);
      if (ch) {
        ch.joined = !ch.joined;
        ch.participantsCount += ch.joined ? 1 : -1;
      }
    },
    incrementChallengeProgress(state, action: PayloadAction<string>) {
      const ch = state.challenges.find((c) => c.id === action.payload);
      if (ch && ch.progress < ch.target) {
        ch.progress += 1;
        if (ch.progress >= ch.target) {
          state.user.xp += ch.xpReward;
        }
      }
    },
    bookTrainer(state, action: PayloadAction<TrainerBooking>) {
      state.bookings.unshift(action.payload);
      state.calendarEvents.push({
        id: `cal-${Date.now()}`,
        title: `Session w/ ${action.payload.trainerName}`,
        date: action.payload.date,
        time: action.payload.slot,
        type: "trainer",
        completed: false,
      });
      state.user.xp += 60;
    },
    cancelBooking(state, action: PayloadAction<string>) {
      const b = state.bookings.find((item) => item.id === action.payload);
      if (b) b.status = "cancelled";
    },
    updateEquipmentStatus(
      state,
      action: PayloadAction<{
        id: string;
        status: GymEquipment["status"];
        maintenanceNote?: string;
      }>
    ) {
      const eq = state.equipment.find((e) => e.id === action.payload.id);
      if (eq) {
        eq.status = action.payload.status;
        eq.lastUpdated = "Just now";
        eq.reportedBy = state.user.name;
        if (action.payload.maintenanceNote !== undefined) {
          eq.maintenanceNote = action.payload.maintenanceNote;
        }
      }
    },
    toggleGymCheckIn(state) {
      state.user.gymCheckedIn = !state.user.gymCheckedIn;
      state.gymOccupancy += state.user.gymCheckedIn ? 1 : -1;
    },
    moveCalendarEvent(
      state,
      action: PayloadAction<{ eventId: string; newDate: string }>
    ) {
      const ev = state.calendarEvents.find((e) => e.id === action.payload.eventId);
      if (ev) ev.date = action.payload.newDate;
    },
    toggleCalendarEventComplete(state, action: PayloadAction<string>) {
      const ev = state.calendarEvents.find((e) => e.id === action.payload);
      if (ev) {
        ev.completed = !ev.completed;
        if (ev.completed) state.user.xp += 40;
      }
    },
    addCalendarEvent(state, action: PayloadAction<CalendarEvent>) {
      state.calendarEvents.push(action.payload);
    },
    togglePostLike(state, action: PayloadAction<string>) {
      const p = state.posts.find((post) => post.id === action.payload);
      if (p) {
        p.likedByMe = !p.likedByMe;
        p.likes += p.likedByMe ? 1 : -1;
      }
    },
    addPostComment(
      state,
      action: PayloadAction<{ postId: string; text: string }>
    ) {
      const p = state.posts.find((post) => post.id === action.payload.postId);
      if (p) {
        p.comments.push({
          id: `cm-${Date.now()}`,
          author: state.user.name,
          text: action.payload.text,
          time: "Just now",
        });
      }
    },
    createPost(
      state,
      action: PayloadAction<{ content: string; group: string; badge?: string }>
    ) {
      state.posts.unshift({
        id: `ps-${Date.now()}`,
        authorName: state.user.name,
        authorRole:
          state.user.role === "trainer"
            ? "Verified Coach"
            : `${state.user.membershipTier} Member`,
        authorAvatar: state.user.avatar,
        group: action.payload.group,
        content: action.payload.content,
        achievementBadge: action.payload.badge,
        likes: 0,
        likedByMe: false,
        comments: [],
        createdAt: "Just now",
      });
      state.user.xp += 35;
    },
    reportPost(state, action: PayloadAction<string>) {
      const p = state.posts.find((post) => post.id === action.payload);
      if (p) p.reported = true;
    },
    addAIMessage(state, action: PayloadAction<AIChatMessage>) {
      state.aiMessages.push(action.payload);
    },
  },
});

export const {
  switchRole,
  addWater,
  addSteps,
  logMeal,
  removeMeal,
  saveRoutine,
  completeWorkout,
  toggleChallengeJoin,
  incrementChallengeProgress,
  bookTrainer,
  cancelBooking,
  updateEquipmentStatus,
  toggleGymCheckIn,
  moveCalendarEvent,
  toggleCalendarEventComplete,
  addCalendarEvent,
  togglePostLike,
  addPostComment,
  createPost,
  reportPost,
  addAIMessage,
} = fitSphereSlice.actions;

export default fitSphereSlice.reducer;
