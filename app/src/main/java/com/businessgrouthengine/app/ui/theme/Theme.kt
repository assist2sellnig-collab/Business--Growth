package com.businessgrouthengine.app.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

private val RoyalBlue = Color(0xFF1D4ED8)
private val RoyalBlueDark = Color(0xFF1E3A8A)
private val EmeraldGreen = Color(0xFF059669)

private val LightColorScheme = lightColorScheme(
    primary = RoyalBlue,
    secondary = EmeraldGreen,
    tertiary = RoyalBlueDark
)

@Composable
fun BusinessGrowthEngineTheme(
    content: @Composable () -> Unit
) {
    MaterialTheme(
        colorScheme = LightColorScheme,
        content = content
    )
}
