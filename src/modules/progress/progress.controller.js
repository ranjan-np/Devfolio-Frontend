import DevLog from "../devlog/devlog.model.js";
import Snippet from "../snippet/snippet.model.js";

// GET DASHBOARD PROGRESS
export const getDashboardProgress = async (req, res) => {
  try {
    const userId = req.userId;

    // Last 180 days
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 180);

    const endDate = new Date();

    // Fetch activity within range
    const devLogs = await DevLog.find({
      userId,
      createdAt: { $gte: startDate },
    }).select("createdAt");

    const snippets = await Snippet.find({
      userId,
      createdAt: { $gte: startDate },
    }).select("createdAt");

    // Build activity map
    const activityMap = {};

    [...devLogs, ...snippets].forEach((item) => {
      const date = item.createdAt.toISOString().split("T")[0];

      if (!activityMap[date]) {
        activityMap[date] = 0;
      }

      activityMap[date] += 1;
    });

    // Generate continuous heatmap data
    const heatmapData = [];

    for (
      let d = new Date(startDate);
      d <= endDate;
      d.setDate(d.getDate() + 1)
    ) {
      const dateStr = d.toISOString().split("T")[0];

      heatmapData.push({
        date: dateStr,
        count: activityMap[dateStr] || 0,
      });
    }

    // Stats
    const totalDevLogs = devLogs.length;
    const totalSnippets = snippets.length;
    const totalActivities = totalDevLogs + totalSnippets;
    const activeDays = Object.keys(activityMap).length;

    // Recent Activity (last 5 combined)
    const recentDevLogs = await DevLog.find({ userId })
      .sort({ createdAt: -1 })
      .limit(5)
      .select("title createdAt");

    const recentSnippets = await Snippet.find({ userId })
      .sort({ createdAt: -1 })
      .limit(5)
      .select("title createdAt");

    const mergedRecent = [
      ...recentDevLogs.map((item) => ({
        type: "DevLog",
        title: item.title,
        createdAt: item.createdAt,
      })),
      ...recentSnippets.map((item) => ({
        type: "Snippet",
        title: item.title,
        createdAt: item.createdAt,
      })),
    ]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);

    res.status(200).json({
      stats: {
        totalDevLogs,
        totalSnippets,
        totalActivities,
        activeDays,
      },
      heatmap: heatmapData,
      recentActivities: mergedRecent,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};