import type { RouteConfig } from 'vue-router'
import { defineComponent, h } from 'vue'
import TeamLandingPage from "@/pages/pages_ocbydata/Home/TeamLandingPage.vue";
import SharingPage from "@/pages/pages_ocbydata/SharingPage.vue";
import ConnectingPage from "@/pages/pages_ocbydata/ConnectingPage.vue";
import HandoutsPage from "@/pages/pages_ocbydata/HandoutsPage.vue";
import ArticlesPage from "@/pages/pages_ocbydata/ArticlesPage.vue";
import UsingPage from "@/pages/pages_ocbydata/UsingPage.vue";
import UsecasesPage from "@/pages/pages_ocbydata/UsecasesPage.vue";
import PresencePage from "@/pages/pages_ocbydata/PresencePage.vue";
import EventsPage from "@/pages/pages_ocbydata/EventsPage.vue";
import TeamPage from "@/pages/pages_ocbydata/Team/TeamPage.vue";

function defineTodoComponent(options: { text: string; nested?: boolean }) {
  return defineComponent({
    render() {
      return h('div', [
        h('span', `todo ${options.text}`),
        ...options.nested
          ? [h('div', { class: 'ml-3' }, [ h('router-view')])]
          : []
      ])
    }
  })
}


/**
 * Children routes for team pages
 */
export const routes: RouteConfig[] = [
  // todo: complete the routes
  // todo: replace the `defineTodoComponent` with the actual components
  {
    path: "",
    name: "TeamLandingPage",
    component: TeamLandingPage,
  },
  {
    path: "team",
    name: "Team",
    component: TeamPage,
  },
  {
    path: "sharing/presence",
    name: "Presence",
    component: PresencePage,
  },
  {
    path: "article/title",
    name: "Article",
    component: ArticlesPage,
  },
  {
    path: "handout/title",
    name: "Handout",
    component: HandoutsPage,
  },
  {
    path: "connecting",
    name: "Connecting",
    component: ConnectingPage,
  },
  {
    path: "using",
    name: "Using",
    component: UsingPage,
    children: [
      {
        path: "usecases/title",
        name: "Usecases",
        component: UsecasesPage,
      },
      {
        path: "events",
        name: "Events",
        component: EventsPage,
      },
    ]
  },
];
