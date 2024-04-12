import type { RouteConfig } from 'vue-router'
import { defineComponent, h } from 'vue'

function defineTodoComponent(options: { name: string; nested?: boolean }) {
  return defineComponent({
    render() {
      return h('div', [
        h('span', `todo ${options.name}`),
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
    component: defineTodoComponent({ name: 'TeamLandingPage' }),
  },
  {
    path: "sharing",
    name: "Sharing",
    component: defineTodoComponent({ name: 'sharing' }),
  },
  {
    path: 'sharing/presence',
    name: 'Presence',
    component: defineTodoComponent({ name: 'sharing/presence' }),
  },
  {
    path: 'article/title',
    name: 'Article',
    component: defineTodoComponent({ name: 'article/title' }),
  },
  {
    path: 'handout/title',
    name: 'Handout',
    component: defineTodoComponent({ name: 'handout/title' }),
  },
  {
    path: 'connecting',
    name: 'Connecting',
    component: defineTodoComponent({ name: 'connecting' }),
  },
  {
    path: 'using',
    name: 'Using',
    component: defineTodoComponent({ name: 'using', nested: true }),
    children: [
      {
        path: 'usecases/title',
        name: 'Usecases',
        component: defineTodoComponent({ name: 'using/usecases/title' }),
      },
    ]
  },
];