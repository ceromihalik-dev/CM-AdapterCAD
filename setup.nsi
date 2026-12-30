Unicode true
!include "MUI2.nsh"
Name "CM AdapterCAD ${VERSION}"
OutFile "dist/CM-AdapterCAD-${VERSION}-Setup-x64.exe"
InstallDir "$LOCALAPPDATA\Programs\CM AdapterCAD"
RequestExecutionLevel user
SetCompressor zlib
!define MUI_ICON "adapter.ico"
!define MUI_UNICON "adapter.ico"
VIProductVersion "${VERSION}.0"
VIAddVersionKey "ProductName" "CM AdapterCAD"
VIAddVersionKey "CompanyName" "C. Mihalik"
VIAddVersionKey "LegalCopyright" "© C. Mihalik"
VIAddVersionKey "FileDescription" "CM AdapterCAD Setup"
VIAddVersionKey "FileVersion" "${VERSION}"
!define MUI_ABORTWARNING
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_INSTFILES
!define MUI_FINISHPAGE_RUN "$INSTDIR\CM-AdapterCAD.exe"
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "German"
!define KEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\CM-AdapterCAD"
Section
 SetOutPath "$INSTDIR"
 File /r "build/*"
 WriteUninstaller "$INSTDIR\Uninstall.exe"
 CreateShortcut "$DESKTOP\CM AdapterCAD.lnk" "$INSTDIR\CM-AdapterCAD.exe" "" "$INSTDIR\resources\app\adapter.ico"
 CreateShortcut "$SMPROGRAMS\CM AdapterCAD.lnk" "$INSTDIR\CM-AdapterCAD.exe" "" "$INSTDIR\resources\app\adapter.ico"
 WriteRegStr HKCU "${KEY}" "DisplayName" "CM AdapterCAD"
 WriteRegStr HKCU "${KEY}" "DisplayVersion" "${VERSION}"
 WriteRegStr HKCU "${KEY}" "Publisher" "C. Mihalik"
 WriteRegStr HKCU "${KEY}" "DisplayIcon" "$INSTDIR\resources\app\adapter.ico"
 WriteRegStr HKCU "${KEY}" "UninstallString" '"$INSTDIR\Uninstall.exe"'
SectionEnd
Section "Uninstall"
 Delete "$DESKTOP\CM AdapterCAD.lnk"
 Delete "$SMPROGRAMS\CM AdapterCAD.lnk"
 DeleteRegKey HKCU "${KEY}"
 !include "remove.nsh"
 Delete "$INSTDIR\Uninstall.exe"
 RMDir "$INSTDIR"
SectionEnd
