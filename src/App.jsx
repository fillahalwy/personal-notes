import React from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import { LocaleProvider } from './contexts/LocaleContext';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import AddPage from './pages/AddPage';
import ArchivesPage from './pages/ArchivesPage';
import DetailPage from './pages/DetailPage';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/Loginpage';
import ToggleTheme from './components/ToggleTheme';
import ToggleLanguage from './components/ToggleLanguage';
import { getUserLogged, putAccessToken } from './utils/network-data';
import { FiLogOut } from 'react-icons/fi';

class App extends React.Component{
    constructor(props){
        super(props);

        this.state = {
            authedUser: null,
            initializing: true,
            theme: localStorage.getItem('theme') || 'dark',
            toggleTheme: () => {
                this.setState((prevState) => {
                    const newTheme = prevState.theme === 'dark' ? 'light' : 'dark';
                    localStorage.setItem('theme', newTheme);
                    return{
                        theme: newTheme
                    };
                });
            },
            language: localStorage.getItem('language') || 'id',
            toggleLanguage: () => {
                this.setState((prevState) => {
                    const newLanguage = prevState.language === 'id' ? 'en' : 'id';
                    localStorage.setItem('language', newLanguage);
                    return{
                        language: newLanguage
                    }
                })
            }
        }

        this.onLoginSuccess = this.onLoginSuccess.bind(this);
        this.onLogout = this.onLogout.bind(this);
    }
    
    async componentDidMount() {
        const { data } = await getUserLogged();
        document.documentElement.setAttribute('data-theme', this.state.theme);
        this.setState(() => {
          return {
            authedUser: data,
            initializing: false,
          };
        });
    }

    componentDidUpdate(prevProps, prevState) {
        if (prevState.theme !== this.state.theme) {
          document.documentElement.setAttribute('data-theme', this.state.theme);
        }
      }

    async onLoginSuccess({ accessToken }) {
        putAccessToken(accessToken);
        const { data } = await getUserLogged();

        this.setState(() => {
            return {
            authedUser: data,
            };
        });
    }

    onLogout() {
        this.setState(() => {
            return {
                authedUser: null
            }
        });

        putAccessToken('');
    }

    render(){
        if(this.state.initializing){
            return(
                <LocaleProvider value={this.state}>
                    <div className="app-container">
                        <header>
                            <h1>
                                <Link to='/'>{ this.state.language === 'id' ? 'Aplikasi Catatan' : 'Notes App' }</Link>
                            </h1>
                        </header>
                        <main>
                            <h3>Loading...</h3>
                        </main>
                    </div>
                </LocaleProvider>
            )
        }

        if(this.state.authedUser === null){
            return(
                <LocaleProvider value={this.state}>
                    <div className="app-container">
                        <header>
                            <h1>
                                <Link to='/'>{ this.state.language === 'id' ? 'Aplikasi Catatan' : 'Notes App' }</Link>
                            </h1>
                            <ToggleLanguage />
                            <ToggleTheme /> 
                        </header>
                        <main>
                            <Routes>
                                <Route path='/*' element={<LoginPage loginSuccess={this.onLoginSuccess} />} />
                                <Route path='/register' element={<RegisterPage/>} />
                            </Routes>
                        </main>
                    </div>
                </LocaleProvider>
                
            )
        }

        return(
            <LocaleProvider value={this.state}>
                <div className="app-container">
                    <header>
                        <h1>
                            <Link to='/'>{ this.state.language === 'id' ? 'Aplikasi Catatan' : 'Notes App' }</Link>
                        </h1>
                        <Navigation />
                        <ToggleLanguage />
                        <ToggleTheme /> 
                        <button className='button-logout' type='button' onClick={this.onLogout}><FiLogOut /> {this.state.authedUser.name}</button>
                    </header>
                    <main>
                        <Routes>
                            <Route path='/' element={ <HomePage /> } />
                            <Route path='/notes/new' element={ <AddPage /> } />
                            <Route path='/notes/:id' element={ <DetailPage /> }/>
                            <Route path='/archives' element={ <ArchivesPage /> } />
                        </Routes>
                    </main>
                </div>
            </LocaleProvider>
        )
    }
}

export default App;
