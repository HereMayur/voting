import Vue from "vue"
import VueRouter from "vue-router"
import store from "../store"

Vue.use(VueRouter)

const routes = [
  {
    path: "/",
    name: "Home",
    component: () => import("../views/Home.vue"),
    meta: { public: true },
  },
  {
    path: "/public-portal",
    name: "PublicPortal",
    component: () => import("../views/PublicPortal.vue"),
    meta: { public: true },
  },
  {
    path: "/login",
    name: "Login",
    component: () => import("../views/LoginSimple.vue"),
    meta: { requiresGuest: true },
  },
  {
    path: "/signup",
    name: "Signup",
    component: () => import("../views/Signup.vue"),
    meta: { requiresGuest: true },
  },
  {
    path: "/public",
    name: "PublicDashboard",
    component: () => import("../views/PublicDashboard.vue"),
    meta: { requiresAuth: true, roles: ["public"] },
  },
  {
    path: "/officer",
    name: "OfficerDashboard",
    component: () => import("../views/BoothOfficerDashboard.vue"),
    meta: { requiresAuth: true, roles: ["officer"] },
  },
  {
    path: "/login-debug",
    name: "LoginDebug",
    component: () => import("../views/LoginDebug.vue"),
    meta: { public: true },
  },
  {
    path: "/dashboard",
    name: "Dashboard",
    component: () => import("../views/DashboardSimple.vue"),
    meta: { requiresAuth: true },
  },
        {
          path: "/voter-verify",
          name: "VoterVerify",
          component: () => import("../views/BiometricVerification.vue"),
          meta: { requiresAuth: true, roles: ["officer"] },
        },
        {
          path: "/fraud-detection",
          name: "FraudDetection",
          component: () => import("../views/FraudDetection.vue"),
          meta: { requiresAuth: true, roles: ["admin"] },
        },
        {
          path: "/booth-monitoring",
          name: "BoothMonitoring",
          component: () => import("../views/BoothMonitoring.vue"),
          meta: { requiresAuth: true, roles: ["admin"] },
        },
        {
          path: "/public-complaint",
          name: "PublicComplaint",
          component: () => import("../views/PublicComplaintPortal.vue"),
          meta: { public: true },
        },
  {
    path: "/alerts",
    name: "Alerts",
    component: () => import("../views/Alerts.vue"),
    meta: { requiresAuth: true, roles: ["admin"] },
  },
  {
    path: "/reports",
    name: "Reports",
    component: () => import("../views/Reports.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/submit-report",
    name: "SubmitReport",
    component: () => import("../views/SubmitReport.vue"),
    meta: { requiresAuth: true, roles: ["public"] },
  },
  {
    path: "/settings",
    name: "Settings",
    component: () => import("../views/Settings.vue"),
    meta: { requiresAuth: true },
  },
]

const router = new VueRouter({
  mode: "history",
  base: process.env.BASE_URL,
  routes,
})

// Handle navigation errors globally
const originalPush = router.push
router.push = function push(location) {
  return originalPush.call(this, location).catch(err => {
    if (err.name !== 'NavigationDuplicated') {
      throw err
    }
  })
}

// Navigation guards
router.beforeEach((to, from, next) => {
  const isAuthenticated = store.getters["auth/isAuthenticated"]
  const userRole = store.getters["auth/userRole"]

  if (to.meta.public) {
    next()
  } else if (to.meta.requiresAuth && !isAuthenticated) {
    next("/login")
  } else if (to.meta.requiresGuest && isAuthenticated) {
    next("/dashboard")
  } else if (to.meta.roles && !to.meta.roles.includes(userRole)) {
    next("/dashboard")
  } else {
    next()
  }
})

export default router
