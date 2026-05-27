# BabyDose — Expo Go (React Native)

Calendário vacinal infantil com responsividade para celular e tablet.

## Pré-requisitos

- Node.js 18+
- npm ou yarn
- App **Expo Go** instalado no celular (iOS ou Android)

## Instalação

```bash
cd babydose
npm install
```

## Rodar no Expo Go

```bash
npx expo start
```

Escaneie o QR Code gerado com o app **Expo Go** no seu celular.

## Responsividade

- **Celular (< 600px):** layout em coluna única, bottom tabs compactos
- **Tablet (≥ 600px):** layout em duas colunas, cards lado a lado

## Estrutura

```
App.jsx                    # Navegação (Bottom Tabs) + estado global
src/
  screens/
    Home.jsx               # Dashboard
    VaccinationCalendar.jsx # Calendário de vacinas
    ChildRegistration.jsx  # Cadastro de crianças
    Insights.jsx           # FAQ, mitos, canais oficiais
  components/
    ui/                    # Button, Card, ProgressBar
    vaccine/               # VaccineCard, VaccineGroup, VaccineDetail
    ChildForm.jsx
    VaccineStatusBadge.jsx
  services/                # vaccineService, storageService
  storage/                 # AsyncStorage wrapper
  data/                    # vaccines.json, faq.js, myths.js
  styles/                  # colors.js, globalStyles.js
  utils/                   # ageUtils.js
```
