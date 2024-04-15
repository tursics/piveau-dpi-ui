import type { RouteConfig } from 'vue-router'
import { defineComponent, h } from 'vue'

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
    component: defineTodoComponent({ text: "TeamLandingPage" }),
  },
  {
    path: "sharing",
    name: "Sharing",
    component: defineTodoComponent({ text: "sharing" }),
  },
  {
    path: "sharing/presence",
    name: "Presence",
    component: defineTodoComponent({ text: "sharing/presence" }),
  },
  {
    path: "article/title",
    name: "Article",
    component: defineTodoComponent({ text: "article/title" }),
  },
  {
    path: "handout/title",
    name: "Handout",
    component: defineTodoComponent({ text: "handout/title" }),
  },
  {
    path: "connecting",
    name: "Connecting",
    component: defineTodoComponent({ text: "connecting" }),
  },
  {
    path: "using",
    name: "Using",
    component: defineTodoComponent({ text: "using", nested: true }),
    children: [
      {
        path: "usecases/title",
        name: "Usecases",
        component: defineTodoComponent({ text: "using/usecases/title" }),
      },
    ]
  },
];