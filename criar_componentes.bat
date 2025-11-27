@echo off
echo Criando componentes do Vigilaro v5.0 Redesign...
echo.

REM Criar ScoreCircular.js
(
echo import React from 'react';
echo import { View, Text, StyleSheet } from 'react-native';
echo.
echo const ScoreCircular = ^({ valor = 85, status = 'Excelente' }^) =^> {
echo   const getColor = ^(^) =^> {
echo     if ^(valor ^>= 71^) return '#4CAF50';
echo     if ^(valor ^>= 41^) return '#FF9800';
echo     return '#E53935';
echo   };
echo   const color = getColor^(^);
echo   return ^(
echo     ^<View style={styles.container}^>
echo       ^<Text style={styles.title}^>Pontuacao de Seguranca^</Text^>
echo       ^<View style={styles.scoreContainer}^>
echo         ^<View style={[styles.circle, { borderColor: color }]}^>
echo           ^<Text style={[styles.scoreNumber, { color }]}^>{valor}^</Text^>
echo         ^</View^>
echo         ^<View style={styles.statusContainer}^>
echo           ^<Text style={[styles.statusText, { color }]}^>{status}^</Text^>
echo           ^<Text style={styles.description}^>Todos os sistemas funcionando normalmente^</Text^>
echo         ^</View^>
echo       ^</View^>
echo     ^</View^>
echo   ^);
echo };
echo const styles = StyleSheet.create^({container:{backgroundColor:'#FFF',borderRadius:16,padding:20,marginHorizontal:16,marginTop:16,elevation:3},title:{fontSize:14,color:'#757575',marginBottom:16,textAlign:'center'},scoreContainer:{flexDirection:'row',alignItems:'center'},circle:{width:100,height:100,borderRadius:50,borderWidth:8,justifyContent:'center',alignItems:'center'},scoreNumber:{fontSize:40,fontWeight:'bold'},statusContainer:{flex:1,marginLeft:20},statusText:{fontSize:24,fontWeight:'bold',marginBottom:8},description:{fontSize:14,color:'#757575'}}^);
echo export default ScoreCircular;
) > components\ScoreCircular.js

echo ScoreCircular.js criado!
pause