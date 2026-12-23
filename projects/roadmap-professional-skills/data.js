window.IT_SUPPORT_DATA = {
  "topics": [
    {
      "id": "windows-client",
      "title": "Windows 10 / 11",
      "category": "Sistemas Operativos",
      "priority": 5,
      "difficulty": "Básico",
      "source": "Capturas + frecuente",
      "studyMinutes": 180,
      "tags": [
        "Windows",
        "L1",
        "Desktop"
      ],
      "summary": "Base del soporte de escritorio: inicio de sesión, perfiles, drivers, servicios, eventos, rendimiento y recuperación.",
      "mustKnow": [
        "Diferenciar problema de usuario, perfil, equipo, red o aplicación.",
        "Conocer Device Manager, Services, Event Viewer, Task Manager, Settings, Control Panel y Windows Update.",
        "Saber reparar problemas comunes sin reinstalar de entrada."
      ],
      "l1Tasks": [
        "Recolectar síntomas, verificar conectividad, reiniciar servicios, revisar actualizaciones, reinstalar drivers, limpiar temporales, documentar ticket."
      ],
      "l2Tasks": [
        "Crear o reparar perfil local, revisar eventos, modificar servicios, unir equipo al dominio, aplicar políticas básicas, diagnosticar BSOD o fallos de arranque simples."
      ],
      "commands": [
        "winver",
        "msinfo32",
        "devmgmt.msc",
        "services.msc",
        "eventvwr.msc",
        "taskmgr",
        "sfc /scannow",
        "DISM /Online /Cleanup-Image /RestoreHealth"
      ],
      "interview": [
        "¿Cómo diagnosticas una PC lenta?",
        "¿Qué diferencias hay entre cuenta local y cuenta de dominio?",
        "¿Qué revisarías si Windows Update falla?"
      ],
      "related": [
        "Active Directory",
        "Windows Server",
        "Drivers",
        "Event Viewer"
      ],
      "pitfalls": [
        "Reinstalar Windows sin validar perfil, disco, RAM o malware.",
        "No documentar cambios realizados."
      ]
    },
    {
      "id": "windows-server",
      "title": "Windows Server",
      "category": "Sistemas Operativos",
      "priority": 4,
      "difficulty": "Intermedio",
      "source": "Capturas + frecuente",
      "studyMinutes": 240,
      "tags": [
        "Server",
        "L2",
        "Microsoft"
      ],
      "summary": "Entorno donde suelen vivir AD DS, DNS, DHCP, archivos compartidos, impresión, políticas y servicios internos.",
      "mustKnow": [
        "Concepto de rol/feature.",
        "Diferencia entre servidor miembro y controlador de dominio.",
        "Servicios críticos: AD DS, DNS, DHCP, File/Print Services."
      ],
      "l1Tasks": [
        "Identificar servicios caídos, recopilar logs, validar acceso a recursos y escalar con evidencia."
      ],
      "l2Tasks": [
        "Crear usuarios/grupos básicos, revisar DHCP leases, reiniciar servicios controladamente, verificar DNS y permisos compartidos."
      ],
      "commands": [
        "Server Manager",
        "services.msc",
        "eventvwr.msc",
        "dcdiag",
        "repadmin /replsummary"
      ],
      "interview": [
        "¿Qué servicios suelen correr en un Windows Server de oficina?",
        "¿Qué no harías sin autorización en un servidor?"
      ],
      "related": [
        "Active Directory",
        "DNS",
        "DHCP",
        "File Server"
      ],
      "pitfalls": []
    },
    {
      "id": "active-directory",
      "title": "Active Directory",
      "category": "Identidad y Directorio",
      "priority": 5,
      "difficulty": "Intermedio",
      "source": "Capturas + frecuente",
      "studyMinutes": 360,
      "tags": [
        "AD",
        "Microsoft",
        "L1",
        "L2"
      ],
      "summary": "Servicio de directorio central para usuarios, equipos, grupos, permisos y autenticación en dominios Windows.",
      "mustKnow": [
        "Usuarios, grupos, OU, equipos, dominio, controlador de dominio, LDAP, Kerberos.",
        "Diferencia entre resetear contraseña y desbloquear cuenta.",
        "Grupos de seguridad vs distribución.",
        "Principio de mínimo privilegio."
      ],
      "l1Tasks": [
        "Resetear contraseña, desbloquear cuenta, verificar grupos, revisar datos del usuario, confirmar expiración de password."
      ],
      "l2Tasks": [
        "Crear/deshabilitar usuarios, mover usuarios a OU, agregar/quitar grupos, crear equipos, unir equipos al dominio, aplicar plantillas simples."
      ],
      "commands": [
        "dsa.msc",
        "dsquery user",
        "net user /domain",
        "gpupdate /force",
        "whoami /groups"
      ],
      "interview": [
        "Explícame qué haces cuando un usuario no puede iniciar sesión.",
        "¿Qué es una OU?",
        "¿Por qué conviene usar grupos para permisos?"
      ],
      "related": [
        "GPO",
        "DNS",
        "Domain Join",
        "Entra ID",
        "Permisos NTFS"
      ],
      "pitfalls": [
        "Dar permisos directos a usuarios en lugar de grupos.",
        "Eliminar usuarios en vez de deshabilitarlos."
      ]
    },
    {
      "id": "entra-id",
      "title": "Microsoft Entra ID / Azure AD",
      "category": "Identidad y Directorio",
      "priority": 5,
      "difficulty": "Intermedio",
      "source": "Capturas + frecuente",
      "studyMinutes": 300,
      "tags": [
        "Cloud",
        "Microsoft",
        "Identity"
      ],
      "summary": "Identidad cloud de Microsoft usada para Microsoft 365, MFA, acceso condicional, SSO y dispositivos gestionados.",
      "mustKnow": [
        "Azure AD ahora se llama Microsoft Entra ID.",
        "Usuarios, grupos, roles, MFA, SSO, dispositivos, licencias.",
        "Diferencia entre AD local, Entra ID e híbrido."
      ],
      "l1Tasks": [
        "Verificar usuario, MFA, licencia, grupos y estado de bloqueo.",
        "Guiar enrolamiento MFA."
      ],
      "l2Tasks": [
        "Crear usuarios, asignar licencias, resetear MFA, revisar sign-in logs básicos, agregar a grupos, validar sincronización híbrida."
      ],
      "commands": [
        "Portal Entra",
        "Get-MgUser",
        "Get-MgUserAuthenticationMethod"
      ],
      "interview": [
        "¿Qué diferencia hay entre Active Directory y Entra ID?",
        "¿Qué revisarías si Teams dice que la cuenta no tiene licencia?"
      ],
      "related": [
        "Microsoft 365",
        "MFA",
        "Intune",
        "Conditional Access"
      ],
      "pitfalls": []
    },
    {
      "id": "m365",
      "title": "Microsoft 365 / Office 365",
      "category": "Productividad y SaaS",
      "priority": 5,
      "difficulty": "Básico",
      "source": "Capturas + frecuente",
      "studyMinutes": 300,
      "tags": [
        "M365",
        "Office",
        "Cloud"
      ],
      "summary": "Conjunto de servicios: Exchange Online, Teams, SharePoint, OneDrive, Office apps y administración de licencias.",
      "mustKnow": [
        "Licencias, buzones, OneDrive, Teams, SharePoint, aplicaciones instaladas, web vs desktop.",
        "Relación entre licencia y acceso a servicio."
      ],
      "l1Tasks": [
        "Resolver problemas de Outlook/Teams/OneDrive, verificar licencia, reinstalar Office, limpiar credenciales."
      ],
      "l2Tasks": [
        "Asignar licencias, revisar estado de servicio, crear mailbox/shared mailbox si está autorizado, gestionar grupos básicos."
      ],
      "commands": [
        "Microsoft 365 admin center",
        "outlook /safe",
        "Office repair",
        "dsregcmd /status"
      ],
      "interview": [
        "¿Qué revisarías si Outlook no sincroniza?",
        "¿Qué es un shared mailbox?"
      ],
      "related": [
        "Exchange Online",
        "Teams",
        "OneDrive",
        "SharePoint",
        "Entra ID"
      ],
      "pitfalls": []
    },
    {
      "id": "exchange-online",
      "title": "Exchange Online / Outlook",
      "category": "Productividad y SaaS",
      "priority": 5,
      "difficulty": "Básico",
      "source": "Capturas + frecuente",
      "studyMinutes": 240,
      "tags": [
        "Email",
        "Outlook",
        "M365"
      ],
      "summary": "Servicio de correo empresarial de Microsoft y cliente Outlook; muy frecuente en soporte.",
      "mustKnow": [
        "Buzón, alias, shared mailbox, distribución, calendario, OST/PST, Autodiscover.",
        "Diferencia entre Outlook desktop y Outlook web."
      ],
      "l1Tasks": [
        "Configurar perfil, reparar OST, abrir Outlook en modo seguro, revisar conectividad, guiar firma y calendario."
      ],
      "l2Tasks": [
        "Asignar permisos Full Access/Send As, revisar reglas, crear shared mailbox, validar Autodiscover/DNS con escalamiento."
      ],
      "commands": [
        "outlook /safe",
        "control mlcfg32.cpl",
        "Test-EmailAutoConfiguration",
        "Get-Mailbox"
      ],
      "interview": [
        "Usuario no recibe correos: ¿qué revisas?",
        "¿Qué diferencia hay entre alias y shared mailbox?"
      ],
      "related": [
        "DNS",
        "Microsoft 365",
        "MFA",
        "Credenciales Windows"
      ],
      "pitfalls": []
    },
    {
      "id": "teams",
      "title": "Microsoft Teams",
      "category": "Productividad y SaaS",
      "priority": 4,
      "difficulty": "Básico",
      "source": "Capturas + frecuente",
      "studyMinutes": 120,
      "tags": [
        "Teams",
        "M365",
        "Collaboration"
      ],
      "summary": "Chat, reuniones, llamadas y colaboración. Sus fallos suelen mezclar licencia, red, audio/video y credenciales.",
      "mustKnow": [
        "Cache de Teams, dispositivos de audio/video, permisos, calendario, licencia, estado de servicio."
      ],
      "l1Tasks": [
        "Limpiar caché, verificar micrófono/cámara, reinstalar, probar web, revisar red y licencia."
      ],
      "l2Tasks": [
        "Revisar políticas básicas, Teams admin center, asignación de licencia y problemas de reunión recurrentes."
      ],
      "commands": [
        "ms-teams cache cleanup",
        "mmsys.cpl",
        "Teams admin center"
      ],
      "interview": [
        "Teams no abre o no conecta a una reunión: ¿qué haces?"
      ],
      "related": [
        "Microsoft 365",
        "Exchange Online",
        "VPN",
        "Audio/Video"
      ],
      "pitfalls": []
    },
    {
      "id": "sharepoint-onedrive",
      "title": "SharePoint / OneDrive",
      "category": "Productividad y SaaS",
      "priority": 4,
      "difficulty": "Básico",
      "source": "Capturas + frecuente",
      "studyMinutes": 180,
      "tags": [
        "Files",
        "M365",
        "Cloud"
      ],
      "summary": "Almacenamiento y colaboración cloud; origen habitual de problemas de sincronización y permisos.",
      "mustKnow": [
        "Sincronización, permisos, enlaces compartidos, versionado, límites de ruta, conflictos."
      ],
      "l1Tasks": [
        "Reiniciar OneDrive, revisar iconos de sincronización, liberar espacio, restaurar versión, comprobar permisos."
      ],
      "l2Tasks": [
        "Gestionar permisos de sitio/biblioteca, revisar sharing externo, restaurar archivos, diagnosticar sync masivo."
      ],
      "commands": [
        "onedrive.exe /reset",
        "SharePoint admin center"
      ],
      "interview": [
        "¿Qué harías si OneDrive no sincroniza?"
      ],
      "related": [
        "Microsoft 365",
        "Permisos",
        "DNS"
      ],
      "pitfalls": []
    },
    {
      "id": "dhcp",
      "title": "DHCP",
      "category": "Redes",
      "priority": 5,
      "difficulty": "Básico",
      "source": "Capturas + frecuente",
      "studyMinutes": 180,
      "tags": [
        "Networking",
        "DHCP",
        "L1"
      ],
      "summary": "Protocolo que asigna automáticamente IP, máscara, gateway, DNS y otros parámetros de red.",
      "mustKnow": [
        "Proceso DORA: Discover, Offer, Request, Acknowledge.",
        "Puertos UDP 67/68.",
        "Lease, scope, reservation, exclusion, relay.",
        "IP 169.254.x.x indica APIPA cuando no recibe DHCP."
      ],
      "l1Tasks": [
        "Ejecutar ipconfig, renovar IP, verificar cable/Wi‑Fi, comparar con otro equipo, documentar IP/gateway/DNS."
      ],
      "l2Tasks": [
        "Revisar scope, leases, reservas, servicio DHCP, conflictos de IP, relay y logs del servidor."
      ],
      "commands": [
        "ipconfig /all",
        "ipconfig /release",
        "ipconfig /renew",
        "Get-DhcpServerv4Lease"
      ],
      "interview": [
        "Un usuario tiene IP 169.254.x.x. ¿Qué significa?",
        "Explica DORA."
      ],
      "related": [
        "DNS",
        "TCP/IP",
        "Wi‑Fi",
        "VLAN"
      ],
      "pitfalls": [
        "Confundir DHCP con DNS.",
        "Cambiar IP estática sin registrar el cambio."
      ]
    },
    {
      "id": "dns",
      "title": "DNS",
      "category": "Redes",
      "priority": 5,
      "difficulty": "Básico",
      "source": "Capturas + frecuente",
      "studyMinutes": 180,
      "tags": [
        "Networking",
        "DNS",
        "AD"
      ],
      "summary": "Sistema que traduce nombres a direcciones IP. Crítico para Internet, AD, correo y servicios internos.",
      "mustKnow": [
        "A, CNAME, MX, TXT, PTR.",
        "DNS interno vs público.",
        "En AD, DNS es crítico para localizar controladores de dominio."
      ],
      "l1Tasks": [
        "Probar nombre vs IP, limpiar caché, cambiar a DNS correcto, verificar resolución."
      ],
      "l2Tasks": [
        "Revisar registros internos, forwarders, zonas, replicación, Autodiscover/MX si corresponde."
      ],
      "commands": [
        "nslookup",
        "ipconfig /flushdns",
        "Resolve-DnsName",
        "ping nombre"
      ],
      "interview": [
        "Internet por IP funciona pero por nombre no. ¿Qué sospechas?"
      ],
      "related": [
        "DHCP",
        "Active Directory",
        "Exchange Online",
        "TCP/IP"
      ],
      "pitfalls": []
    },
    {
      "id": "tcpip",
      "title": "TCP/IP, IPv4, Gateway y Subnetting básico",
      "category": "Redes",
      "priority": 5,
      "difficulty": "Básico",
      "source": "Frecuente mercado",
      "studyMinutes": 240,
      "tags": [
        "Networking",
        "IP"
      ],
      "summary": "Conocimientos mínimos para diagnosticar conectividad: IP, máscara, gateway, DNS, puertos y rutas.",
      "mustKnow": [
        "IP identifica el host; máscara define red; gateway permite salir a otras redes; DNS resuelve nombres.",
        "Diferencia entre LAN y WAN.",
        "Puertos TCP/UDP básicos."
      ],
      "l1Tasks": [
        "Identificar configuración incorrecta, probar ping/tracert, detectar falta de gateway o DNS."
      ],
      "l2Tasks": [
        "Interpretar rutas, VLAN básica, firewall, NAT, conflictos y segmentación."
      ],
      "commands": [
        "ipconfig /all",
        "ping",
        "tracert",
        "pathping",
        "netstat -ano",
        "Test-NetConnection"
      ],
      "interview": [
        "¿Qué significa gateway?",
        "¿Qué pruebas haces si no hay Internet?"
      ],
      "related": [
        "DHCP",
        "DNS",
        "VPN",
        "Firewall"
      ],
      "pitfalls": []
    },
    {
      "id": "vpn",
      "title": "VPN",
      "category": "Redes y Acceso Remoto",
      "priority": 5,
      "difficulty": "Básico",
      "source": "Capturas + frecuente",
      "studyMinutes": 180,
      "tags": [
        "VPN",
        "Remote Work",
        "Security"
      ],
      "summary": "Conexión segura hacia la red corporativa. Frecuente en trabajo remoto.",
      "mustKnow": [
        "Cliente VPN, credenciales, MFA, split tunnel/full tunnel, certificado, DNS interno."
      ],
      "l1Tasks": [
        "Verificar Internet, credenciales, MFA, versión cliente, hora del equipo, reinstalar perfil, probar red alternativa."
      ],
      "l2Tasks": [
        "Revisar grupos de acceso, logs, certificados, rutas, DNS interno y políticas de firewall."
      ],
      "commands": [
        "ipconfig /all",
        "route print",
        "rasphone",
        "Test-NetConnection"
      ],
      "interview": [
        "VPN conecta pero no accede a carpetas internas. ¿Qué revisas?"
      ],
      "related": [
        "MFA",
        "DNS",
        "Firewall",
        "Remote Desktop"
      ],
      "pitfalls": []
    },
    {
      "id": "wifi",
      "title": "Wi‑Fi",
      "category": "Redes",
      "priority": 4,
      "difficulty": "Básico",
      "source": "Capturas + frecuente",
      "studyMinutes": 120,
      "tags": [
        "Networking",
        "WiFi"
      ],
      "summary": "Conectividad inalámbrica: SSID, señal, autenticación, roaming y drivers.",
      "mustKnow": [
        "SSID, contraseña, WPA2/WPA3, bandas 2.4/5 GHz, driver, perfil guardado."
      ],
      "l1Tasks": [
        "Olvidar red, reinstalar driver, probar cerca del AP, comparar con otros usuarios, validar IP."
      ],
      "l2Tasks": [
        "Revisar AP, VLAN, DHCP, saturación, canales, Radius/802.1X si existe."
      ],
      "commands": [
        "netsh wlan show profiles",
        "netsh wlan show interfaces",
        "ipconfig /all"
      ],
      "interview": [
        "Solo un usuario no conecta al Wi‑Fi. ¿Cómo aislas el problema?"
      ],
      "related": [
        "DHCP",
        "DNS",
        "Drivers",
        "802.1X"
      ],
      "pitfalls": []
    },
    {
      "id": "firewall",
      "title": "Firewall y seguridad perimetral",
      "category": "Redes y Seguridad",
      "priority": 4,
      "difficulty": "Intermedio",
      "source": "Capturas + frecuente",
      "studyMinutes": 240,
      "tags": [
        "Firewall",
        "Security",
        "Networking"
      ],
      "summary": "Controla tráfico permitido/denegado entre redes o hacia Internet. En capturas aparece firewall y WatchGuard.",
      "mustKnow": [
        "Reglas, puertos, NAT, VPN, logs, whitelist/blacklist.",
        "Diferencia entre firewall local de Windows y firewall perimetral."
      ],
      "l1Tasks": [
        "Validar si un puerto está bloqueado, documentar origen/destino/puerto, escalar con evidencia."
      ],
      "l2Tasks": [
        "Revisar logs básicos, confirmar regla existente, coordinar cambios autorizados."
      ],
      "commands": [
        "Test-NetConnection host -Port 443",
        "netsh advfirewall show allprofiles"
      ],
      "interview": [
        "Una app no conecta al servidor: ¿cómo verificas si es firewall?"
      ],
      "related": [
        "VPN",
        "TCP/IP",
        "NAT",
        "Security"
      ],
      "pitfalls": []
    },
    {
      "id": "gpo",
      "title": "Group Policy / GPO",
      "category": "Identidad y Directorio",
      "priority": 5,
      "difficulty": "Intermedio",
      "source": "Capturas + frecuente",
      "studyMinutes": 240,
      "tags": [
        "AD",
        "GPO",
        "Windows"
      ],
      "summary": "Políticas centralizadas para configurar Windows, seguridad, scripts, unidades, impresoras y restricciones.",
      "mustKnow": [
        "LPO vs GPO, OU, link, inheritance, enforced, security filtering.",
        "gpupdate y gpresult para diagnóstico."
      ],
      "l1Tasks": [
        "Ejecutar gpupdate/gpresult, confirmar OU del usuario/equipo, documentar política no aplicada."
      ],
      "l2Tasks": [
        "Crear GPO sencilla, mapear unidad, desplegar impresora, ajustar password policy si autorizado."
      ],
      "commands": [
        "gpupdate /force",
        "gpresult /r",
        "rsop.msc"
      ],
      "interview": [
        "Una política no se aplica. ¿Qué revisas?"
      ],
      "related": [
        "Active Directory",
        "Domain Join",
        "Permisos",
        "Impresoras"
      ],
      "pitfalls": []
    },
    {
      "id": "domain-join",
      "title": "Unir equipos al dominio",
      "category": "Identidad y Directorio",
      "priority": 5,
      "difficulty": "Intermedio",
      "source": "Frecuente mercado",
      "studyMinutes": 120,
      "tags": [
        "AD",
        "Windows",
        "L2"
      ],
      "summary": "Tarea simple de segundo nivel: registrar un equipo Windows en el dominio corporativo.",
      "mustKnow": [
        "Requiere DNS correcto hacia AD, credenciales autorizadas, nombre de equipo válido, conectividad al DC."
      ],
      "l1Tasks": [
        "Detectar que el equipo no está en dominio y recopilar datos."
      ],
      "l2Tasks": [
        "Cambiar nombre del equipo, unir al dominio, mover objeto a OU correcta, validar login, aplicar GPO."
      ],
      "commands": [
        "sysdm.cpl",
        "Add-Computer -DomainName dominio.local",
        "nltest /dsgetdc:dominio.local"
      ],
      "interview": [
        "¿Por qué falla un domain join si DNS apunta a 8.8.8.8?"
      ],
      "related": [
        "DNS",
        "Active Directory",
        "GPO"
      ],
      "pitfalls": []
    },
    {
      "id": "permissions",
      "title": "Permisos NTFS y carpetas compartidas",
      "category": "Sistemas y Seguridad",
      "priority": 5,
      "difficulty": "Intermedio",
      "source": "Frecuente mercado",
      "studyMinutes": 240,
      "tags": [
        "Permissions",
        "File Server",
        "AD"
      ],
      "summary": "Base para resolver accesos a carpetas compartidas y unidades de red.",
      "mustKnow": [
        "Permisos Share vs NTFS; herencia; lectura/modificación/control total; grupos.",
        "Permiso efectivo = combinación de permisos, con Deny prevaleciendo."
      ],
      "l1Tasks": [
        "Confirmar ruta, usuario, grupo, mensaje de error, mapear unidad, probar acceso."
      ],
      "l2Tasks": [
        "Agregar grupo autorizado, revisar herencia, crear carpeta compartida sencilla, validar permisos efectivos."
      ],
      "commands": [
        "\\server\\share",
        "whoami /groups",
        "icacls",
        "net use"
      ],
      "interview": [
        "Un usuario no accede a una carpeta. ¿Qué revisas?"
      ],
      "related": [
        "Active Directory",
        "GPO",
        "File Server"
      ],
      "pitfalls": []
    },
    {
      "id": "printers",
      "title": "Impresoras y MFP",
      "category": "Hardware y Periféricos",
      "priority": 5,
      "difficulty": "Básico",
      "source": "Capturas + frecuente",
      "studyMinutes": 180,
      "tags": [
        "Printers",
        "Hardware",
        "L1"
      ],
      "summary": "Uno de los incidentes más comunes: cola trabada, driver, IP, tóner, permisos o impresora offline.",
      "mustKnow": [
        "Cola de impresión, spooler, driver, IP de impresora, impresora compartida, MFP scan to email/folder."
      ],
      "l1Tasks": [
        "Reiniciar spooler, limpiar cola, reinstalar impresora, validar IP, imprimir página de prueba, comprobar tóner/papel."
      ],
      "l2Tasks": [
        "Configurar impresora de red, puerto TCP/IP, permisos, despliegue por GPO, scan to folder/email básico."
      ],
      "commands": [
        "services.msc",
        "printmanagement.msc",
        "Restart-Service Spooler",
        "control printers"
      ],
      "interview": [
        "No imprime nadie vs no imprime un usuario: ¿cómo cambia el diagnóstico?"
      ],
      "related": [
        "GPO",
        "DNS",
        "Permisos",
        "Networking"
      ],
      "pitfalls": []
    },
    {
      "id": "hardware",
      "title": "Hardware PC, notebooks y periféricos",
      "category": "Hardware y Periféricos",
      "priority": 5,
      "difficulty": "Básico",
      "source": "Capturas + frecuente",
      "studyMinutes": 240,
      "tags": [
        "Hardware",
        "Desktop",
        "L1"
      ],
      "summary": "Diagnóstico de fallos físicos: disco, RAM, fuente, pantalla, teclado, batería, docking station y periféricos.",
      "mustKnow": [
        "POST, BIOS/UEFI, SMART, RAM, drivers, docking, garantía.",
        "Diferencia entre síntoma físico y software."
      ],
      "l1Tasks": [
        "Cambiar cable/periférico, revisar Device Manager, pruebas básicas, comprobar SMART, documentar asset."
      ],
      "l2Tasks": [
        "Diagnóstico más avanzado, reemplazo de RAM/SSD, imagen de equipo, coordinación RMA."
      ],
      "commands": [
        "wmic diskdrive get status",
        "chkdsk",
        "mdsched.exe",
        "powercfg /batteryreport"
      ],
      "interview": [
        "PC no enciende: ¿qué pruebas haces primero?"
      ],
      "related": [
        "Windows",
        "Drivers",
        "Imaging",
        "Inventory"
      ],
      "pitfalls": []
    },
    {
      "id": "remote-tools",
      "title": "Herramientas de acceso remoto",
      "category": "Herramientas de Soporte",
      "priority": 5,
      "difficulty": "Básico",
      "source": "Frecuente mercado",
      "studyMinutes": 120,
      "tags": [
        "Remote",
        "L1",
        "Tools"
      ],
      "summary": "Permiten asistir usuarios sin presencia física: TeamViewer, AnyDesk, Quick Assist, BeyondTrust/Bomgar, NinjaOne, etc.",
      "mustKnow": [
        "Consentimiento del usuario, seguridad, registro de sesión, permisos elevados, latencia."
      ],
      "l1Tasks": [
        "Conectar, pedir autorización, reproducir problema, guiar usuario, dejar evidencia en ticket."
      ],
      "l2Tasks": [
        "Ejecutar acciones elevadas, transferir logs, instalar agente, soporte desatendido autorizado."
      ],
      "commands": [
        "Quick Assist",
        "mstsc",
        "TeamViewer",
        "AnyDesk"
      ],
      "interview": [
        "¿Cómo mantienes la seguridad durante una sesión remota?"
      ],
      "related": [
        "Ticketing",
        "Windows",
        "VPN"
      ],
      "pitfalls": []
    },
    {
      "id": "ticketing",
      "title": "Ticketing / ITSM",
      "category": "Procesos IT",
      "priority": 5,
      "difficulty": "Básico",
      "source": "Capturas + frecuente",
      "studyMinutes": 180,
      "tags": [
        "ITSM",
        "Process",
        "L1"
      ],
      "summary": "Gestión ordenada de incidentes y solicitudes: registrar, categorizar, priorizar, resolver, escalar y cerrar.",
      "mustKnow": [
        "Incidente vs request.",
        "Prioridad = impacto + urgencia.",
        "SLA, cola, asignación, notas internas y comunicación al usuario."
      ],
      "l1Tasks": [
        "Crear ticket completo, clasificar, pedir datos mínimos, actualizar estado, escalar con evidencia."
      ],
      "l2Tasks": [
        "Mejorar KB, identificar problemas repetidos, crear plantillas, coordinar cambios simples."
      ],
      "commands": [
        "ServiceNow",
        "Jira Service Management",
        "Zendesk",
        "Freshservice",
        "ManageEngine"
      ],
      "interview": [
        "¿Qué información debe tener un buen ticket?",
        "¿Cuándo escalas?"
      ],
      "related": [
        "SLA",
        "Escalation",
        "Documentation",
        "ITIL"
      ],
      "pitfalls": [
        "Cerrar tickets sin confirmar resolución.",
        "Escalar sin pruebas ni contexto."
      ]
    },
    {
      "id": "sla-itil",
      "title": "SLA, ITIL básico e incident management",
      "category": "Procesos IT",
      "priority": 4,
      "difficulty": "Básico",
      "source": "Capturas + frecuente",
      "studyMinutes": 180,
      "tags": [
        "ITIL",
        "SLA",
        "Process"
      ],
      "summary": "Lenguaje común de soporte: acuerdos de nivel de servicio, incidentes, requests, problemas y cambios.",
      "mustKnow": [
        "SLA no es solo velocidad: define tiempos y expectativas.",
        "Incidente restaura servicio; problema busca causa raíz; cambio controla riesgos."
      ],
      "l1Tasks": [
        "Priorizar, comunicar avances, cumplir tiempos, reabrir si corresponde."
      ],
      "l2Tasks": [
        "Coordinar incidentes mayores, participar en post-mortem, proponer mejora de KB."
      ],
      "commands": [],
      "interview": [
        "Diferencia entre incidente, problema y solicitud."
      ],
      "related": [
        "Ticketing",
        "Documentation",
        "Escalation"
      ],
      "pitfalls": []
    },
    {
      "id": "documentation",
      "title": "Documentación y Knowledge Base",
      "category": "Procesos IT",
      "priority": 5,
      "difficulty": "Básico",
      "source": "Capturas + frecuente",
      "studyMinutes": 120,
      "tags": [
        "KB",
        "Communication"
      ],
      "summary": "La documentación convierte experiencia en proceso reutilizable y reduce errores.",
      "mustKnow": [
        "Qué pasó, impacto, diagnóstico, solución, validación, próximos pasos.",
        "Distinguir nota interna vs comunicación al usuario."
      ],
      "l1Tasks": [
        "Documentar cada ticket con pasos claros, crear artículos simples, capturar evidencia."
      ],
      "l2Tasks": [
        "Crear procedimientos estándar, checklists, artículos de troubleshooting y matrices de escalamiento."
      ],
      "commands": [],
      "interview": [
        "¿Cómo documentas un ticket para que otro técnico pueda continuarlo?"
      ],
      "related": [
        "Ticketing",
        "SLA",
        "Troubleshooting"
      ],
      "pitfalls": []
    },
    {
      "id": "powershell",
      "title": "PowerShell básico",
      "category": "Automatización",
      "priority": 4,
      "difficulty": "Intermedio",
      "source": "Capturas + frecuente",
      "studyMinutes": 240,
      "tags": [
        "PowerShell",
        "Windows",
        "Automation"
      ],
      "summary": "Shell moderna de Windows para administración, diagnóstico y automatización.",
      "mustKnow": [
        "Cmdlets, pipeline, Get-Help, ejecución como admin, política de ejecución.",
        "Útil para usuarios, servicios, red, logs y Microsoft 365."
      ],
      "l1Tasks": [
        "Ejecutar comandos de diagnóstico seguros y recopilar información."
      ],
      "l2Tasks": [
        "Automatizar tareas repetitivas, consultar AD/M365, reiniciar servicios, exportar reportes."
      ],
      "commands": [
        "Get-Help",
        "Get-Service",
        "Get-EventLog",
        "Get-ADUser",
        "Get-MgUser",
        "Test-NetConnection",
        "Restart-Service"
      ],
      "interview": [
        "¿Qué ventaja tiene PowerShell sobre CMD?"
      ],
      "related": [
        "CMD",
        "Active Directory",
        "Microsoft 365"
      ],
      "pitfalls": []
    },
    {
      "id": "cmd",
      "title": "CMD y comandos clásicos",
      "category": "Automatización",
      "priority": 5,
      "difficulty": "Básico",
      "source": "Frecuente mercado",
      "studyMinutes": 180,
      "tags": [
        "CMD",
        "Windows",
        "L1"
      ],
      "summary": "Comandos clásicos muy útiles para soporte rápido y diagnóstico.",
      "mustKnow": [
        "ipconfig, ping, tracert, net use, net user, sfc, chkdsk, gpupdate, tasklist."
      ],
      "l1Tasks": [
        "Diagnóstico de red, archivos, servicios, unidades mapeadas y reparación básica."
      ],
      "l2Tasks": [
        "Ejecutar comandos administrativos con criterio y documentar salida relevante."
      ],
      "commands": [
        "ipconfig /all",
        "ping 8.8.8.8",
        "tracert",
        "net use",
        "net user /domain",
        "tasklist",
        "taskkill",
        "sfc /scannow"
      ],
      "interview": [
        "Dime comandos que usarías para diagnosticar red."
      ],
      "related": [
        "PowerShell",
        "Networking",
        "Windows"
      ],
      "pitfalls": []
    },
    {
      "id": "intune",
      "title": "Microsoft Intune / Endpoint Manager",
      "category": "Endpoint Management",
      "priority": 5,
      "difficulty": "Intermedio",
      "source": "Capturas + frecuente",
      "studyMinutes": 360,
      "tags": [
        "Intune",
        "MDM",
        "Microsoft"
      ],
      "summary": "Gestión cloud de equipos y móviles: políticas, cumplimiento, apps, configuración y Autopilot.",
      "mustKnow": [
        "MDM, enrollment, compliance, configuration profiles, app deployment, device wipe, Autopilot."
      ],
      "l1Tasks": [
        "Verificar si un equipo está enrolado, sincronizar políticas, revisar Company Portal."
      ],
      "l2Tasks": [
        "Asignar apps/políticas, revisar compliance, retirar dispositivo, diagnosticar Autopilot básico."
      ],
      "commands": [
        "Company Portal",
        "Intune admin center",
        "dsregcmd /status"
      ],
      "interview": [
        "¿Qué problema resuelve Intune?",
        "¿Qué es Autopilot?"
      ],
      "related": [
        "Entra ID",
        "Windows",
        "MFA",
        "MDM"
      ],
      "pitfalls": []
    },
    {
      "id": "sccm-mecm",
      "title": "SCCM / MECM",
      "category": "Endpoint Management",
      "priority": 3,
      "difficulty": "Intermedio",
      "source": "Frecuente mercado",
      "studyMinutes": 240,
      "tags": [
        "SCCM",
        "MECM",
        "Deployment"
      ],
      "summary": "Plataforma tradicional para despliegue de software, parches, inventario e imágenes Windows.",
      "mustKnow": [
        "Cliente SCCM, collections, deployments, software center, imaging, WSUS integration."
      ],
      "l1Tasks": [
        "Instalar desde Software Center, revisar cliente, reportar error de despliegue."
      ],
      "l2Tasks": [
        "Crear despliegues simples, revisar logs, re-instalar cliente, coordinar imagen de equipos."
      ],
      "commands": [
        "Software Center",
        "Configuration Manager applet",
        "ccmexec service"
      ],
      "interview": [
        "¿Para qué sirve SCCM?"
      ],
      "related": [
        "Intune",
        "Windows Update",
        "Imaging"
      ],
      "pitfalls": []
    },
    {
      "id": "backup",
      "title": "Backup, restore y Veeam",
      "category": "Continuidad",
      "priority": 4,
      "difficulty": "Intermedio",
      "source": "Capturas + frecuente",
      "studyMinutes": 240,
      "tags": [
        "Backup",
        "Veeam",
        "DR"
      ],
      "summary": "Copias de seguridad y restauración. En capturas aparece backup/restore y Veeam.",
      "mustKnow": [
        "RPO/RTO, full/incremental/differential, prueba de restore, regla 3-2-1."
      ],
      "l1Tasks": [
        "Verificar si existe backup, recopilar hora/archivo, derivar restauración según procedimiento."
      ],
      "l2Tasks": [
        "Ejecutar restore autorizado, revisar jobs, alertas y repositorios básicos."
      ],
      "commands": [
        "Veeam console",
        "Windows Previous Versions"
      ],
      "interview": [
        "¿Por qué no alcanza con tener backup si nunca se probó restore?"
      ],
      "related": [
        "File Server",
        "Virtualization",
        "Security"
      ],
      "pitfalls": []
    },
    {
      "id": "virtualization",
      "title": "Virtualización: Hyper‑V, VMware, Proxmox",
      "category": "Infraestructura",
      "priority": 4,
      "difficulty": "Intermedio",
      "source": "Capturas + frecuente",
      "studyMinutes": 300,
      "tags": [
        "Virtualization",
        "Server"
      ],
      "summary": "Permite correr servidores virtuales sobre hardware físico. Aparece en capturas como plus.",
      "mustKnow": [
        "Host, VM, snapshot/checkpoint, vSwitch, datastore, recursos CPU/RAM/disco.",
        "Snapshot no reemplaza backup."
      ],
      "l1Tasks": [
        "Identificar VM caída, verificar estado, recopilar error y escalar."
      ],
      "l2Tasks": [
        "Reiniciar VM autorizada, revisar recursos, crear snapshot temporal antes de cambio si política lo permite."
      ],
      "commands": [
        "Hyper-V Manager",
        "VMware vSphere",
        "Proxmox VE"
      ],
      "interview": [
        "¿Qué diferencia hay entre snapshot y backup?"
      ],
      "related": [
        "Windows Server",
        "Backup",
        "Networking"
      ],
      "pitfalls": []
    },
    {
      "id": "security-basics",
      "title": "Seguridad básica endpoint",
      "category": "Seguridad",
      "priority": 5,
      "difficulty": "Básico",
      "source": "Capturas + frecuente",
      "studyMinutes": 240,
      "tags": [
        "Security",
        "Endpoint",
        "L1"
      ],
      "summary": "Antivirus/EDR, MFA, phishing, BitLocker, actualizaciones y mínimos privilegios.",
      "mustKnow": [
        "Malware, phishing, MFA, BitLocker, Defender, EDR, parches, principio de mínimo privilegio."
      ],
      "l1Tasks": [
        "Aislar equipo sospechoso, no borrar evidencia, reportar phishing, verificar Defender/AV, guiar MFA."
      ],
      "l2Tasks": [
        "Revisar alertas básicas, BitLocker recovery, aplicar políticas, coordinar escaneo completo."
      ],
      "commands": [
        "Windows Security",
        "BitLocker recovery",
        "Defender portal"
      ],
      "interview": [
        "Usuario abrió un adjunto sospechoso. ¿Qué haces?"
      ],
      "related": [
        "MFA",
        "Intune",
        "Firewall",
        "Backup"
      ],
      "pitfalls": []
    },
    {
      "id": "bitlocker",
      "title": "BitLocker",
      "category": "Seguridad",
      "priority": 4,
      "difficulty": "Básico",
      "source": "Frecuente mercado",
      "studyMinutes": 120,
      "tags": [
        "Security",
        "Windows"
      ],
      "summary": "Cifrado de disco de Windows. Muy común en notebooks corporativas.",
      "mustKnow": [
        "Recovery key, TPM, suspensión antes de cambios BIOS, relación con Entra/AD."
      ],
      "l1Tasks": [
        "Ayudar a recuperar clave siguiendo política, verificar estado de cifrado."
      ],
      "l2Tasks": [
        "Administrar recovery keys autorizadas, suspender/reanudar protección antes de mantenimiento."
      ],
      "commands": [
        "manage-bde -status",
        "manage-bde -protectors -get C:"
      ],
      "interview": [
        "Equipo pide clave BitLocker al iniciar: ¿qué haces?"
      ],
      "related": [
        "Windows",
        "Entra ID",
        "Security"
      ],
      "pitfalls": []
    },
    {
      "id": "linux",
      "title": "Linux básico",
      "category": "Sistemas Operativos",
      "priority": 3,
      "difficulty": "Básico",
      "source": "Capturas + frecuente",
      "studyMinutes": 240,
      "tags": [
        "Linux",
        "Server"
      ],
      "summary": "Conocimiento valorado para soporte técnico, logs, servicios, permisos y conectividad.",
      "mustKnow": [
        "Shell, permisos, procesos, servicios, logs, paquetes, red."
      ],
      "l1Tasks": [
        "Ejecutar comandos básicos, revisar espacio, conectividad y servicios."
      ],
      "l2Tasks": [
        "Reiniciar servicios, revisar logs, editar configuración con cuidado, administrar usuarios básicos."
      ],
      "commands": [
        "ls",
        "cd",
        "cat",
        "grep",
        "systemctl status",
        "journalctl -xe",
        "ip a",
        "df -h",
        "top",
        "ssh"
      ],
      "interview": [
        "¿Qué comandos Linux básicos conoces para diagnóstico?"
      ],
      "related": [
        "Networking",
        "Servers",
        "SSH"
      ],
      "pitfalls": []
    },
    {
      "id": "sql-db",
      "title": "SQL y bases de datos básicas",
      "category": "Aplicaciones y Datos",
      "priority": 3,
      "difficulty": "Básico",
      "source": "Capturas + frecuente",
      "studyMinutes": 240,
      "tags": [
        "SQL",
        "Database"
      ],
      "summary": "Varias ofertas piden SQL base o gestión de DB para revisar datos/logs y entender aplicaciones.",
      "mustKnow": [
        "SELECT, WHERE, JOIN básico, tablas, índices, backup, permisos.",
        "Nunca modificar datos en producción sin autorización."
      ],
      "l1Tasks": [
        "Consultar datos de manera segura si el rol lo permite, recopilar errores, verificar conexión."
      ],
      "l2Tasks": [
        "Ejecutar consultas de diagnóstico, revisar logs, validar permisos y conexión a DB."
      ],
      "commands": [
        "SELECT * FROM tabla WHERE condicion;",
        "sqlcmd",
        "MySQL/PostgreSQL clients"
      ],
      "interview": [
        "¿Qué es una consulta SELECT?",
        "¿Qué precauciones tomarías en producción?"
      ],
      "related": [
        "Applications",
        "Logs",
        "Windows Server"
      ],
      "pitfalls": []
    },
    {
      "id": "logs",
      "title": "Logs y Event Viewer",
      "category": "Troubleshooting",
      "priority": 5,
      "difficulty": "Básico",
      "source": "Capturas + frecuente",
      "studyMinutes": 180,
      "tags": [
        "Logs",
        "Troubleshooting"
      ],
      "summary": "Los logs permiten pasar de “no funciona” a evidencia concreta.",
      "mustKnow": [
        "Event Viewer: Application/System/Security.",
        "Niveles: Information, Warning, Error, Critical.",
        "Timestamps y correlación con el incidente."
      ],
      "l1Tasks": [
        "Buscar errores alrededor de la hora del problema, capturar ID y mensaje, adjuntar evidencia."
      ],
      "l2Tasks": [
        "Crear filtros, revisar logs de app/servicio, correlacionar con servidor o endpoint."
      ],
      "commands": [
        "eventvwr.msc",
        "Get-EventLog",
        "Get-WinEvent"
      ],
      "interview": [
        "¿Qué buscas en Event Viewer?"
      ],
      "related": [
        "Windows",
        "Ticketing",
        "Applications"
      ],
      "pitfalls": []
    },
    {
      "id": "software-install",
      "title": "Instalación y troubleshooting de software",
      "category": "Aplicaciones",
      "priority": 5,
      "difficulty": "Básico",
      "source": "Frecuente mercado",
      "studyMinutes": 180,
      "tags": [
        "Software",
        "Windows",
        "L1"
      ],
      "summary": "Instalar, reparar, actualizar y remover aplicaciones manteniendo control de permisos y licencias.",
      "mustKnow": [
        "MSI/EXE, permisos admin, compatibilidad, licencias, dependencias, logs de instalación."
      ],
      "l1Tasks": [
        "Instalar software autorizado, reparar Office, limpiar cache, verificar licencia, elevar pedido."
      ],
      "l2Tasks": [
        "Despliegue mediante Intune/SCCM, logs MSI, silent install, rollback simple."
      ],
      "commands": [
        "appwiz.cpl",
        "winget",
        "msiexec /i paquete.msi /l*v log.txt"
      ],
      "interview": [
        "Una app no instala. ¿Qué revisas?"
      ],
      "related": [
        "Intune",
        "SCCM",
        "Windows",
        "Licensing"
      ],
      "pitfalls": []
    },
    {
      "id": "asset-inventory",
      "title": "Inventario y asset management",
      "category": "Procesos IT",
      "priority": 4,
      "difficulty": "Básico",
      "source": "Frecuente mercado",
      "studyMinutes": 120,
      "tags": [
        "Assets",
        "Process"
      ],
      "summary": "Control de equipos, usuarios asignados, garantía, número de serie, estado y ciclo de vida.",
      "mustKnow": [
        "Asset tag, serial number, modelo, usuario, ubicación, estado, warranty."
      ],
      "l1Tasks": [
        "Registrar entrega/devolución, actualizar inventario, verificar equipo asignado."
      ],
      "l2Tasks": [
        "Onboarding/offboarding de dispositivos, auditorías simples, integración con MDM/RMM."
      ],
      "commands": [
        "msinfo32",
        "wmic bios get serialnumber",
        "Lansweeper",
        "NinjaOne"
      ],
      "interview": [
        "¿Por qué es importante el inventario?"
      ],
      "related": [
        "Onboarding",
        "Intune",
        "Hardware"
      ],
      "pitfalls": []
    },
    {
      "id": "rmm",
      "title": "RMM: NinjaOne / ManageEngine / Lansweeper",
      "category": "Herramientas de Soporte",
      "priority": 3,
      "difficulty": "Intermedio",
      "source": "Capturas + frecuente",
      "studyMinutes": 180,
      "tags": [
        "RMM",
        "MSP",
        "Tools"
      ],
      "summary": "Herramientas para monitoreo, inventario, parches y soporte remoto en múltiples clientes.",
      "mustKnow": [
        "Agente, alertas, scripts, parches, inventario, control remoto."
      ],
      "l1Tasks": [
        "Consultar información del equipo, abrir sesión remota, revisar alertas."
      ],
      "l2Tasks": [
        "Desplegar scripts autorizados, gestionar parches, crear reportes e inventario."
      ],
      "commands": [
        "NinjaOne",
        "ManageEngine Endpoint Central",
        "Lansweeper"
      ],
      "interview": [
        "¿Qué aporta un RMM a un equipo de soporte?"
      ],
      "related": [
        "Remote Tools",
        "Patch Management",
        "Inventory"
      ],
      "pitfalls": []
    },
    {
      "id": "mfa",
      "title": "MFA y autenticación",
      "category": "Identidad y Seguridad",
      "priority": 5,
      "difficulty": "Básico",
      "source": "Capturas + frecuente",
      "studyMinutes": 150,
      "tags": [
        "MFA",
        "Security",
        "Identity"
      ],
      "summary": "Autenticación multifactor: reduce riesgo de cuentas comprometidas, pero genera incidentes frecuentes.",
      "mustKnow": [
        "Métodos: app, SMS, hardware token, FIDO2.",
        "Reset MFA, registro, número perdido, phishing-resistant MFA."
      ],
      "l1Tasks": [
        "Guiar registro, validar identidad del usuario según política, resolver cambio de teléfono."
      ],
      "l2Tasks": [
        "Resetear métodos, revisar logs de inicio de sesión, aplicar política de acceso condicional si autorizado."
      ],
      "commands": [
        "Entra admin center",
        "Sign-in logs"
      ],
      "interview": [
        "Usuario cambió de teléfono y no puede entrar. ¿Qué haces?"
      ],
      "related": [
        "Entra ID",
        "Microsoft 365",
        "VPN",
        "Security"
      ],
      "pitfalls": []
    },
    {
      "id": "cloud-basics",
      "title": "Cloud básico: Azure / AWS",
      "category": "Cloud",
      "priority": 3,
      "difficulty": "Básico",
      "source": "Capturas + frecuente",
      "studyMinutes": 300,
      "tags": [
        "Cloud",
        "Azure",
        "AWS"
      ],
      "summary": "No siempre es L1 puro, pero aparece cada vez más. Conviene conocer conceptos sin venderse como cloud engineer.",
      "mustKnow": [
        "Regiones, recursos, VM, storage, IAM, networking básico, costos.",
        "Diferencia entre SaaS, PaaS e IaaS."
      ],
      "l1Tasks": [
        "Identificar si una incidencia depende de servicio cloud y revisar status page."
      ],
      "l2Tasks": [
        "Revisar VM/servicio básico, permisos, logs y conectividad si el rol lo permite."
      ],
      "commands": [
        "Azure Portal",
        "AWS Console",
        "status.azure.com",
        "health.aws.amazon.com"
      ],
      "interview": [
        "Explica SaaS, PaaS e IaaS con ejemplos."
      ],
      "related": [
        "Microsoft 365",
        "Entra ID",
        "Networking"
      ],
      "pitfalls": []
    },
    {
      "id": "apis-webservices",
      "title": "APIs y web services",
      "category": "Aplicaciones y Datos",
      "priority": 2,
      "difficulty": "Intermedio",
      "source": "Capturas",
      "studyMinutes": 180,
      "tags": [
        "API",
        "Apps"
      ],
      "summary": "En una captura aparece interés en APIs/web services para soporte técnico de aplicaciones.",
      "mustKnow": [
        "HTTP, endpoints, métodos GET/POST, status codes, JSON, autenticación."
      ],
      "l1Tasks": [
        "Recopilar error, URL, método, hora, usuario, screenshot y logs."
      ],
      "l2Tasks": [
        "Probar endpoint con herramientas autorizadas, revisar códigos de respuesta, escalar a desarrollo con evidencia."
      ],
      "commands": [
        "curl",
        "Postman",
        "HTTP 200/400/401/403/404/500"
      ],
      "interview": [
        "¿Qué significa HTTP 500? ¿Y 401?"
      ],
      "related": [
        "SQL",
        "Logs",
        "Cloud"
      ],
      "pitfalls": []
    },
    {
      "id": "communication",
      "title": "Comunicación con usuarios y clientes",
      "category": "Soft Skills",
      "priority": 5,
      "difficulty": "Básico",
      "source": "Capturas + frecuente",
      "studyMinutes": 180,
      "tags": [
        "Soft Skills",
        "Customer Service"
      ],
      "summary": "La comunicación decide si el soporte parece profesional incluso antes de resolver técnicamente.",
      "mustKnow": [
        "Escucha activa, preguntas cerradas/abiertas, expectativas, lenguaje claro, empatía profesional."
      ],
      "l1Tasks": [
        "Confirmar impacto, explicar próximos pasos, evitar culpar al usuario, cerrar con validación."
      ],
      "l2Tasks": [
        "Comunicar incidentes mayores, coordinar con equipos, escribir actualizaciones ejecutivas simples."
      ],
      "commands": [],
      "interview": [
        "¿Cómo manejas un usuario molesto?",
        "¿Cómo explicas un problema técnico a alguien no técnico?"
      ],
      "related": [
        "Ticketing",
        "SLA",
        "Escalation"
      ],
      "pitfalls": []
    },
    {
      "id": "troubleshooting-method",
      "title": "Método de troubleshooting",
      "category": "Troubleshooting",
      "priority": 5,
      "difficulty": "Básico",
      "source": "Frecuente mercado",
      "studyMinutes": 240,
      "tags": [
        "Troubleshooting",
        "L1",
        "L2"
      ],
      "summary": "Método repetible para diagnosticar sin improvisar: definir, aislar, probar, resolver, validar y documentar.",
      "mustKnow": [
        "Síntoma vs causa.",
        "Aislar usuario/equipo/red/aplicación.",
        "Cambiar una variable por vez.",
        "Escalar con evidencia."
      ],
      "l1Tasks": [
        "Preguntar, reproducir, probar básicos, comparar con otro usuario/equipo, documentar."
      ],
      "l2Tasks": [
        "Analizar logs, servicios, permisos, red y cambios recientes antes de escalar."
      ],
      "commands": [],
      "interview": [
        "Dame un ejemplo de troubleshooting estructurado."
      ],
      "related": [
        "Logs",
        "Ticketing",
        "SLA"
      ],
      "pitfalls": []
    }
  ],
  "scenarios": [
    {
      "title": "El usuario no tiene Internet",
      "level": "L1/L2",
      "steps": [
        "Confirmar si afecta a un usuario, varios usuarios o toda la oficina.",
        "Preguntar si usa cable, Wi‑Fi o VPN y desde cuándo sucede.",
        "Revisar ipconfig /all: IP, máscara, gateway y DNS.",
        "Probar ping a gateway, ping a IP pública y resolución DNS.",
        "Si hay IP 169.254.x.x, sospechar DHCP/cable/Wi‑Fi.",
        "Si ping a IP funciona pero nombres no, sospechar DNS.",
        "Documentar pruebas y escalar con IP, gateway, DNS, SSID/VLAN y hora."
      ],
      "tools": [
        "ipconfig /all",
        "ping",
        "tracert",
        "nslookup"
      ]
    },
    {
      "title": "No puede iniciar sesión",
      "level": "L1/L2",
      "steps": [
        "Validar mensaje exacto: contraseña incorrecta, cuenta bloqueada, dominio no disponible, MFA, licencia.",
        "Confirmar si puede entrar en otro equipo o en portal web.",
        "Revisar AD/Entra: bloqueo, expiración de contraseña, grupos, licencia, MFA.",
        "Resetear contraseña o desbloquear según política.",
        "Si es equipo de dominio fuera de red, probar VPN/caché de credenciales.",
        "Cerrar solo cuando el usuario confirme acceso."
      ],
      "tools": [
        "ADUC",
        "Entra admin center",
        "net user /domain"
      ]
    },
    {
      "title": "Outlook no abre o no sincroniza",
      "level": "L1",
      "steps": [
        "Probar Outlook Web para separar cliente vs servicio.",
        "Abrir Outlook en modo seguro.",
        "Revisar licencia, contraseña/MFA, conectividad y estado de Microsoft 365.",
        "Crear perfil nuevo si corresponde.",
        "Reparar Office o regenerar OST si el problema es local.",
        "Documentar error exacto y si afecta a más usuarios."
      ],
      "tools": [
        "outlook /safe",
        "control mlcfg32.cpl",
        "Microsoft 365 admin center"
      ]
    },
    {
      "title": "No imprime",
      "level": "L1/L2",
      "steps": [
        "Determinar si falla solo un usuario o todos.",
        "Revisar impresora online, papel, tóner, IP y cola.",
        "Reiniciar spooler en el equipo afectado.",
        "Imprimir página de prueba y probar desde otro equipo.",
        "Reinstalar driver o puerto TCP/IP si es un usuario.",
        "Si afecta a todos, revisar servidor de impresión, red o impresora física."
      ],
      "tools": [
        "control printers",
        "services.msc",
        "printmanagement.msc"
      ]
    },
    {
      "title": "VPN no conecta",
      "level": "L1/L2",
      "steps": [
        "Confirmar si Internet local funciona.",
        "Validar credenciales, MFA, hora del equipo y versión del cliente VPN.",
        "Probar desde otra red si es posible.",
        "Revisar error exacto y logs del cliente.",
        "Si conecta pero no accede a recursos, revisar DNS interno y rutas.",
        "Escalar con usuario, IP local, hora, error, red usada y pruebas."
      ],
      "tools": [
        "ipconfig /all",
        "route print",
        "Test-NetConnection"
      ]
    },
    {
      "title": "PC lenta",
      "level": "L1",
      "steps": [
        "Preguntar desde cuándo, qué cambió y si ocurre con una app o todo el equipo.",
        "Revisar CPU/RAM/disco en Task Manager.",
        "Comprobar espacio en disco, inicio automático, actualizaciones, antivirus y SMART.",
        "Revisar eventos críticos y reinicios inesperados.",
        "No asumir malware ni formatear sin evidencia.",
        "Documentar hallazgos y acciones."
      ],
      "tools": [
        "taskmgr",
        "eventvwr.msc",
        "chkdsk",
        "Windows Security"
      ]
    },
    {
      "title": "Usuario necesita acceso a una carpeta compartida",
      "level": "L1/L2",
      "steps": [
        "Pedir ruta exacta, captura del error y motivo del acceso.",
        "Verificar si otros usuarios del mismo rol acceden.",
        "Comprobar grupos AD del usuario.",
        "Nunca dar permisos directos sin autorización; usar grupo correspondiente.",
        "Probar acceso y cerrar con validación.",
        "Documentar quién autorizó el cambio."
      ],
      "tools": [
        "whoami /groups",
        "net use",
        "ADUC"
      ]
    },
    {
      "title": "Onboarding de usuario nuevo",
      "level": "L2 sencillo",
      "steps": [
        "Confirmar datos: nombre, apellido, cargo, manager, fecha de ingreso, ubicación y permisos requeridos.",
        "Crear usuario en AD/Entra según plantilla.",
        "Asignar grupos, licencia Microsoft 365 y MFA.",
        "Crear buzón si corresponde.",
        "Preparar equipo, unir a dominio o enrolar en Intune.",
        "Entregar credenciales iniciales siguiendo política y registrar asset."
      ],
      "tools": [
        "ADUC",
        "Entra admin center",
        "Intune",
        "Microsoft 365 admin center"
      ]
    }
  ],
  "labs": [
    {
      "title": "Crear usuario en Active Directory",
      "goal": "Practicar una tarea L2 sencilla y muy frecuente.",
      "steps": [
        "Abrir Active Directory Users and Computers.",
        "Ubicar la OU correcta.",
        "Crear usuario con convención de nombre definida.",
        "Asignar contraseña temporal y forzar cambio al próximo inicio.",
        "Agregar a grupos según rol.",
        "Validar login y documentar."
      ],
      "result": "Usuario creado de forma ordenada y trazable."
    },
    {
      "title": "Unir una PC al dominio",
      "goal": "Comprender la relación entre DNS, AD y equipo Windows.",
      "steps": [
        "Configurar DNS apuntando al controlador de dominio.",
        "Cambiar nombre del equipo si corresponde.",
        "Ejecutar sysdm.cpl y unir al dominio.",
        "Usar credenciales autorizadas.",
        "Reiniciar y probar login de dominio.",
        "Ejecutar gpupdate /force y gpresult /r."
      ],
      "result": "Equipo incorporado al dominio con políticas aplicadas."
    },
    {
      "title": "Mapear una unidad de red",
      "goal": "Practicar acceso a recursos compartidos.",
      "steps": [
        "Confirmar ruta UNC.",
        "Probar acceso manual con \\\\server\\share.",
        "Mapear unidad desde Explorer o net use.",
        "Validar permisos de lectura/escritura.",
        "Documentar grupo asociado."
      ],
      "result": "Unidad disponible para el usuario correcto."
    },
    {
      "title": "Diagnóstico DHCP/DNS",
      "goal": "Separar fallos de dirección IP de fallos de resolución de nombres.",
      "steps": [
        "Ejecutar ipconfig /all.",
        "Identificar IP, gateway y DNS.",
        "Renovar IP.",
        "Probar ping a gateway.",
        "Probar nslookup contra dominio interno y externo.",
        "Escribir conclusión técnica."
      ],
      "result": "Diagnóstico claro para escalar o resolver."
    },
    {
      "title": "Crear una GPO simple",
      "goal": "Entender políticas sin tocar producción real.",
      "steps": [
        "Crear una OU de prueba.",
        "Crear GPO vinculada a esa OU.",
        "Configurar un fondo de pantalla o mapa de unidad de prueba.",
        "Mover usuario/equipo de laboratorio a la OU.",
        "Ejecutar gpupdate /force.",
        "Validar con gpresult /r."
      ],
      "result": "GPO aplicada y comprobada con evidencia."
    },
    {
      "title": "Reparar Outlook local",
      "goal": "Practicar un caso diario de soporte.",
      "steps": [
        "Probar Outlook Web.",
        "Ejecutar outlook /safe.",
        "Deshabilitar add-ins si corresponde.",
        "Crear perfil nuevo.",
        "Reparar Office.",
        "Documentar causa probable."
      ],
      "result": "Cliente Outlook recuperado o escalado con pruebas."
    }
  ],
  "evidence": [
    {
      "file": "2026-06-18 20_47_50-.jpg",
      "role": "Tecnico Informatico / Sistemista IT",
      "detected": [
        "ticket tecnici",
        "PC/notebook/stampanti/periferiche",
        "Windows",
        "Windows Server",
        "Active Directory",
        "DNS",
        "DHCP",
        "GPO",
        "Microsoft 365",
        "Exchange Online",
        "Teams",
        "SharePoint",
        "OneDrive",
        "licenze",
        "MFA",
        "reti aziendali",
        "firewall",
        "VPN",
        "Wi‑Fi",
        "server fisici e virtuali",
        "backup/restore",
        "WatchGuard",
        "Bitdefender GravityZone",
        "Veeam Backup & Replication",
        "NinjaOne",
        "Hyper‑V",
        "VMware",
        "Proxmox",
        "PowerShell",
        "Intune",
        "Entra ID"
      ]
    },
    {
      "file": "2026-06-18 20_48_48-.jpg",
      "role": "Tecnico Help Desk",
      "detected": [
        "chiamate in ingresso",
        "apertura ticket",
        "secondo livello",
        "mail",
        "log di sistema",
        "SQL base",
        "reti",
        "gestione DB",
        "sistemi Windows",
        "pacchetto Office",
        "Linux base",
        "inglese",
        "team working",
        "problem solving"
      ]
    },
    {
      "file": "2026-06-19 11_18_00-.jpg",
      "role": "Business Analyst / support search",
      "detected": [
        "support",
        "documentazione",
        "analisi requisiti",
        "consulenza tecnologica"
      ]
    },
    {
      "file": "2026-06-21 11_24_08-.jpg",
      "role": "Technical Support / Siemens",
      "detected": [
        "SLA",
        "incident prioritization",
        "communication",
        "problem solving",
        "low-code",
        "Java",
        "JavaScript",
        "APIs",
        "web services",
        "SQL",
        "AWS",
        "Azure",
        "Kubernetes",
        "customer-facing support"
      ]
    },
    {
      "file": "2026-06-22 15_18_20-.jpg",
      "role": "Digital Performance Specialist",
      "detected": [
        "analytics",
        "reporting",
        "performance",
        "dashboard",
        "marketing platforms"
      ]
    },
    {
      "file": "2026-06-23 LinkedIn screenshots",
      "role": "IT Support / Help Desk / Service Desk postings",
      "detected": [
        "Windows 10/11",
        "Office 365",
        "Active Directory",
        "ServiceNow/Jira/Zendesk style ticketing",
        "remote support",
        "hardware/software troubleshooting",
        "user support",
        "network basics",
        "VPN",
        "Teams/Outlook",
        "documentation",
        "customer service",
        "escalation"
      ]
    }
  ],
  "checklist": [
    {
      "area": "Imprescindible",
      "items": [
        "Windows 10/11",
        "Active Directory básico",
        "Microsoft 365",
        "Outlook/Teams/OneDrive",
        "DHCP/DNS/TCP-IP",
        "VPN",
        "Ticketing/SLA",
        "Troubleshooting estructurado",
        "Impresoras",
        "Hardware básico"
      ]
    },
    {
      "area": "Muy recomendable",
      "items": [
        "Entra ID",
        "MFA",
        "Intune",
        "GPO",
        "Permisos NTFS",
        "PowerShell básico",
        "Windows Server",
        "Backup/restore",
        "Remote tools",
        "Documentación técnica"
      ]
    },
    {
      "area": "Diferenciador",
      "items": [
        "SCCM/MECM",
        "Veeam",
        "VMware/Hyper‑V/Proxmox",
        "Linux básico",
        "SQL básico",
        "APIs/logs",
        "Cloud Azure/AWS básico",
        "RMM NinjaOne/ManageEngine/Lansweeper",
        "Bitdefender/Defender for Endpoint"
      ]
    }
  ],
  "questions": [
    "Un usuario dice “no tengo Internet”. ¿Qué preguntas haces y qué comandos ejecutas?",
    "Explica DHCP y DNS con tus palabras.",
    "¿Qué significa una IP 169.254.x.x?",
    "¿Qué diferencia hay entre resetear una contraseña y desbloquear una cuenta?",
    "¿Qué revisarías si Outlook no sincroniza?",
    "¿Cómo documentas un ticket correctamente?",
    "¿Cuándo escalarías a segundo nivel?",
    "¿Qué es una GPO y para qué sirve?",
    "¿Por qué DNS es importante para Active Directory?",
    "¿Qué harías si una VPN conecta pero no abre recursos internos?",
    "¿Qué diferencia hay entre Share permissions y NTFS permissions?",
    "¿Qué es MFA y qué incidente común genera?",
    "¿Qué diferencia hay entre AD local y Entra ID?",
    "¿Qué herramientas usarías para soporte remoto?",
    "¿Cómo diagnosticas una PC lenta sin formatear?"
  ]
};