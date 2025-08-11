import { Provider } from "react-redux";
import { store } from "./store/store";
import "antd/dist/reset.css";
import { Layout, Typography } from "antd";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NewsFeed from "./components/NewsFeed/NewsFeed";
import NewsFeedLib from "./components/NewsFeedLib/NewsFeedLib";
import Container from "./components/Container/Container";
import { NavigationMenu } from "./components/NavigationMenu/NavigationMenu";

const { Header, Content } = Layout;
const { Title } = Typography;

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Layout>
          <Header
            style={{
              position: "sticky",
              top: 0,
              zIndex: 1,
              width: "100%",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Container style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Title style={{ color: "white", margin: "0 20px 0 0" }} level={2}>
                Лента новостей
              </Title>
              <NavigationMenu />
            </Container>
          </Header>

          <Content style={{ padding: "40px" }}>
            <Routes>
              <Route path="/newsfeed" element={<NewsFeed />} />
              <Route path="/newsfeedlib" element={<NewsFeedLib />} />
              <Route path="/" element={<NewsFeed />} />
            </Routes>
          </Content>
        </Layout>
      </Router>
    </Provider>
  );
}

export default App;
