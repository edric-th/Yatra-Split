import YatraNavLink from "./YatraNavLink"
import YatraRoute from "./YatraRoute"
import { APP_NAME } from "./config"

const App = () => (
  <div className="app">
    <YatraNavLink />
    <main>
      <YatraRoute />
    </main>
    <footer className="footer">
      <div className="container">&copy; {new Date().getFullYear()} {APP_NAME}. Plan together, split fairly.</div>
    </footer>
  </div>
)

export default App
