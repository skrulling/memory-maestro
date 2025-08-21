import { LyricsSection, ParsedLyrics } from '@/types/lyrics'

export function parseLyrics(content: string): ParsedLyrics {
  const lines = content.split('\n').filter(line => line.trim() !== '')
  
  let title = 'Unknown Song'
  const sections: LyricsSection[] = []
  let currentSection: LyricsSection | null = null
  
  // Extract title from first heading
  const titleMatch = lines[0]?.match(/^#\s*(.+)/)
  if (titleMatch) {
    title = titleMatch[1].trim()
    lines.shift() // Remove title line
  }
  
  for (const line of lines) {
    const trimmedLine = line.trim()
    
    // Skip empty lines
    if (!trimmedLine) continue
    
    // Check if this is a section header
    const sectionMatch = trimmedLine.match(/^\[([^\]]+)\]/i)
    if (sectionMatch) {
      // Save previous section
      if (currentSection && currentSection.content.length > 0) {
        sections.push(currentSection)
      }
      
      // Start new section
      const label = sectionMatch[1].toLowerCase()
      const type = getSectionType(label)
      currentSection = {
        type,
        label: sectionMatch[1],
        content: []
      }
      continue
    }
    
    // Check if this is a markdown heading (section)
    const headingMatch = trimmedLine.match(/^#+\s*(.+)/)
    if (headingMatch) {
      // Save previous section
      if (currentSection && currentSection.content.length > 0) {
        sections.push(currentSection)
      }
      
      const label = headingMatch[1].toLowerCase()
      const type = getSectionType(label)
      currentSection = {
        type,
        label: headingMatch[1],
        content: []
      }
      continue
    }
    
    // This is a lyrics line
    if (!currentSection) {
      currentSection = {
        type: 'other',
        content: []
      }
    }
    
    // Skip lines that are just markup or stage directions
    if (!trimmedLine.startsWith('*') && !trimmedLine.startsWith('_')) {
      currentSection.content.push(trimmedLine)
    }
  }
  
  // Don't forget the last section
  if (currentSection && currentSection.content.length > 0) {
    sections.push(currentSection)
  }
  
  // If no sections were found, treat all lines as one section
  if (sections.length === 0 && lines.length > 0) {
    const allLyrics = lines.filter(line => {
      const trimmed = line.trim()
      return trimmed && !trimmed.startsWith('#') && !trimmed.startsWith('*') && !trimmed.startsWith('_')
    })
    
    if (allLyrics.length > 0) {
      sections.push({
        type: 'other',
        content: allLyrics
      })
    }
  }
  
  // Collect all lyrics lines for question generation
  const allLines = sections.flatMap(section => section.content)
  
  return {
    title,
    sections,
    allLines
  }
}

function getSectionType(label: string): LyricsSection['type'] {
  const lower = label.toLowerCase()
  
  if (lower.includes('verse')) return 'verse'
  if (lower.includes('chorus') || lower.includes('refrain')) return 'chorus'
  if (lower.includes('bridge')) return 'bridge'
  if (lower.includes('intro')) return 'intro'
  if (lower.includes('outro') || lower.includes('ending')) return 'outro'
  
  return 'other'
}