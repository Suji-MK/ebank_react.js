import {withRouter} from 'react-router-dom'

import Cookies from 'js-cookie'
import {
  HeaderLogo,
  HeaderLogoutBtn,
  NavigationContainer,
} from './styledComponents'

const Header = props => {
  const onClickLogout = () => {
    const {history} = props
    Cookies.remove('jwt_token')
    history.replace('/ebank/login')
  }

  return (
    <>
      <NavigationContainer>
        <HeaderLogo
          src="https://assets.ccbp.in/frontend/react-js/ebank-logo-img.png"
          alt="website logo"
        />
        <HeaderLogoutBtn type="button" onClick={onClickLogout}>
          Logout
        </HeaderLogoutBtn>
      </NavigationContainer>
    </>
  )
}

export default withRouter(Header)