const sidebarMenu = [
  {
    title: 'Dashboard',
    children: [
      {
        icon: 'HomeTrendUp',
        title: 'Dashboard',
        type: 'item',
        url: '/dashboard'
      },
      {
        icon: 'Menu',
        title: 'My tasks',
        type: 'collapse',
        children: [
          {
            type: 'item',
            title: 'Tasks list',
            url: '/tasks/'
          },
          {
            type: 'item',
            title: 'Add task',
            url: '/tasks/add'
          }
        ]
      }
    ]
  },

  {
    title: 'Services',
    children: [
      {
        icon: 'Driver',
        title: 'Resumen',
        type: 'item',
        url: '/services/overview'
      },
      {
        icon: 'Add',
        title: 'Register service',
        type: 'item',
        url: '/services/add'
      },
      {
        icon: 'DocumentText1',
        title: 'Reports',
        type: 'collapse',
        children: [
          {
            type: 'item',
            title: 'Reports list',
            url: '/reports'
          },
          {
            type: 'item',
            title: 'Add reports',
            url: '/reports/add'
          }
        ]
      },
      {
        icon: 'Alarm',
        title: 'Alerts',
        type: 'collapse',
        children: [
          {
            type: 'item',
            title: 'Alerts list',
            url: '/alerts'
          },
          {
            type: 'item',
            title: 'Add alerts',
            url: '/alerts/add'
          }
        ]
      },
    ]
  },

  {
    title: 'Billing',
    children: [
      {
        icon: 'DollarSquare',
        title: 'Billing',
        type: 'collapse',
        children: [
          {
            type: 'item',
            title: 'Facturas',
            url: '/billing'
          },
          {
            type: 'item',
            title: 'Agregar facturas',
            url: '/billing/add'
          }
        ]
      }
    ]
  },

  {
    title: 'Customers',
    children: [
      {
        icon: 'UserSquare',
        title: 'Customers',
        type: 'collapse',
        children: [
          {
            type: 'item',
            title: 'Customer list',
            url: '/customers'
          },
          {
            type: 'item',
            title: 'Add customer',
            url: '/customers/add'
          }
        ]
      },
    ]
  },

  {
    title: 'Users',
    children: [
      {
        icon: 'UserOctagon',
        title: 'Users',
        type: 'collapse',
        children: [
          {
            type: 'item',
            title: 'Users list',
            url: '/users'
          },
          {
            type: 'item',
            title: 'Add user',
            url: '/users/add'
          },
          {
            type: 'item',
            title: 'User overview',
            url: '/users/overview'
          }
        ],
      },
    ]
  },

  {
    title: 'Settings',
    children: [
      {
        icon: 'Setting5',
        title: 'Settings',
        type: 'collapse',
        children: [
          {
            type: 'item',
            title: 'Company details',
            url: 'settings/company/details'
          },
          {
            type: 'item',
            title: 'Add company details',
            url: 'settings/company/add'
          }
        ]
      },
    ]
  }
]

export const constants = {
  sidebarMenu,
}

