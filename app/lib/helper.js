export function entriesToMarkdown(entries,type){
    if(!entries?.length) return "";

    // if it does not empty then return this 

     return (
        // Here type will be experience , project education etc 
    `## ${type}\n\n` +
    entries
      .map((entry) => {
        const dateRange = entry.current
          ? `${entry.startDate} - Present`
          : `${entry.startDate} - ${entry.endDate}`;
        return `### ${entry.title} @ ${entry.organization}\n${dateRange}\n\n${entry.description}`;
      })
      .join("\n\n")
  );
}