<!-- #roject structure -->

src/app/
├── components/
│   ├── navbar/
│   │   ├── navbar.component.ts
│   │   ├── navbar.component.html
│   │   └── navbar.component.css
│   └── sidebar/
│       ├── sidebar.component.ts
│       ├── sidebar.component.html
│       └── sidebar.component.css
├── core/
│   ├── guards/
│   │   └── auth.guard.ts
│   ├── models/
│   │   ├── login-request.model.ts
│   │   └── user.model.ts
│   └── services/
│       ├── api.service.ts
│       ├── auth.service.ts
│       └── user.service.ts
├── features/
│   ├── auth/login/
│   │   ├── login.component.ts
│   │   ├── login.component.html
│   │   └── login.component.css
│   ├── dashboard/
│   │   ├── dashboard.component.ts
│   │   ├── dashboard.component.html
│   │   └── dashboard.component.css
│   └── users/
│       ├── users.component.ts
│       ├── users.component.html
│       └── users.component.css
├── layouts/
│   ├── main-layout.component.ts
│   ├── main-layout.component.html
│   └── main-layout.component.css
├── app.config.ts
├── app.routes.ts
├── app.component.ts
└── app.component.html