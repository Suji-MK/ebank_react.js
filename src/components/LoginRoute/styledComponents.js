import styled from 'styled-components'

export const BgContainer = styled.div`
  background-color: #152850;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const CardContainer = styled.div`
  background-color: #e0eefe;
  height: 80vh;
  width: 60%;
  border: none;
  border-radius: 25px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const LoginRouteLogo = styled.img`
  height: 350px;
  width: 450px;
  margin-top: 80px;
  margin-bottom: 80px;
`

export const LoginRouterWelcomeHeading = styled.h1`
  color: #152850;
  font-size: 36px;
  font-family: 'Roboto';
  font-weight: bold;
`

export const FormContainer = styled.form`
  background-color: #ffffff;
  height: 80vh;
  width: 50%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border: none;
  border-radius: 25px;
  padding-left: 10px;
  padding-right: 10px;
`

export const LoginRouteButton = styled.button`
  background-color: #1565d8;
  color: #ffffff;
  width: 100%;
  border: none;
  border-radius: 4px;
  margin-top: 20px;
  font-size: 14px;
  font-family: 'Roboto';
  padding-top: 10px;
  padding-bottom: 10px;
  outline: none;
`

export const ErrorMsg = styled.p`
  color: #ff0b37;
  text-align: center;
`

export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin-bottom: 20px;
`

export const InputLabel = styled.label`
  color: #5a7184;
  font-size: 14px;
  font-family: 'Roboto';
  font-weight: bold;
  margin-bottom: 10px;
`

export const InputField = styled.input`
  height: 40px;
  border: 1px solid #c3cad9;
  border-radius: 6px;
  padding-left: 10px;
  font-size: 14px;
  font-family: 'Roboto';
  outline: none;
`