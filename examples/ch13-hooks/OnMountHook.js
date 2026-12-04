import {
  createApp,
  defineComponent,
  h,
  hFragment,
} from "../../packages/runtime/dist/orbaiseta-fe-framework-from-scratch.js";

const NameComponent = defineComponent({
  onMounted() {
    console.log(`NameComponent mounted with name ${this.props.name}`);
  },

  render() {
    return h("p", {}, [this.props.name]);
  },
});

const App = defineComponent({
  render() {
    return hFragment([
      h(NameComponent, { name: "Alice" }),
      h(NameComponent, { name: "Bob" }),
      h(NameComponent, { name: "Charlie" }),
      h(NameComponent, { name: "Dave" }),
      h(NameComponent, { name: "Eve" }),
    ]);
  },
});

createApp(App).mount(document.body);
