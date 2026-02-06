import Header from '../Header'

import {
  BgContainer,
  CardContainer,
  CardHeading,
  CardImage,
} from './styledComponents'

const HomeRoute = () => (
  <>
    <BgContainer>
      <Header />
      <CardContainer>
        <CardHeading>Your Flexibility, Our Excellence</CardHeading>
        <CardImage
          src="https://assets.ccbp.in/frontend/react-js/ebank-digital-card-img.png"
          alt="digital card"
        />
      </CardContainer>
    </BgContainer>
  </>
)

export default HomeRoute