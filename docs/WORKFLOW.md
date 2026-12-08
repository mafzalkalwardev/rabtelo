# Rabtelo call workflow

```mermaid
flowchart TD
  publicHome[PublicHome] --> signIn[SignIn]
  signIn --> role{UserRole}
  role -->|agent| agentDesk[AgentDesk]
  role -->|admin| adminHome[AdminWorkspace]
  agentDesk --> callRequest[CallRequest]
  callRequest --> normalize[NormalizeDestination]
  normalize --> international{InternationalDestination}
  international -->|confirmation required| confirm[ConfirmDestination]
  international -->|local or confirmed| selectLine[SelectAvailableLine]
  confirm --> selectLine
  selectLine --> asterisk[AsteriskCallControl]
  inbound[InboundFromConfiguredSIM] --> asterisk
  asterisk --> callState[ConfirmedCallState]
  callState --> context[CustomerContext]
  context --> result[SaveResultAndNotes]
  result --> hangup[BrowserHangupOrRemoteEnd]
  hangup --> release[ConfirmChannelReleased]
```

The public homepage is not the signed-in desk. The agent workspace, customer records, and call history use the authenticated session. Admins configure users, lines, the phone connection, and reporting. Asterisk is authoritative for call setup, active channels, and media.
