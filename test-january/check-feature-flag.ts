#!/usr/bin/env node

// Script to check if Agent SDK feature flag is enabled for your account
// Usage: CURSOR_API_KEY=your_key tsx check-feature-flag.ts

import { CursorAgent, CursorAgentError, type WorkingLocation } from "@cursor-ai/january";

async function checkFeatureFlag() {
	console.log("🔍 Checking Agent SDK feature flag status...\n");

	const apiKey = process.env.CURSOR_API_KEY;
	if (!apiKey) {
		console.error("❌ Missing CURSOR_API_KEY. Export CURSOR_API_KEY to run this check.");
		process.exit(1);
	}

	const workingLocation: WorkingLocation = {
		type: "local",
		localDirectory: process.cwd(),
	};

	const agent = new CursorAgent({
		apiKey,
		model: "claude-4-sonnet", // Specify a model to avoid "Model name is not valid" error
		workingLocation,
	});

	try {
		// Try to submit a simple test message
		const { stream } = agent.submit({
			message: "Say hello",
		});

		// Try to read the first update from the stream
		const iterator = stream[Symbol.asyncIterator]();
		const firstUpdate = await iterator.next();

		if (firstUpdate.done) {
			console.log("⚠️  Stream completed immediately (unexpected)");
		} else {
			console.log("✅ Feature flag appears to be ENABLED!");
			console.log("   Received update:", firstUpdate.value.type);
			console.log("\n   Your account has Agent SDK access.");
		}
	} catch (err) {
		if (err instanceof CursorAgentError) {
			const errorMessage = err.message.toLowerCase();
			
			if (errorMessage.includes("unauthorized") || 
			    errorMessage.includes("not enabled") ||
			    errorMessage.includes("limited access")) {
				console.log("❌ Feature flag is NOT ENABLED");
				console.log("\n   Error:", err.message);
				console.log("\n   To enable Agent SDK access:");
				console.log("   1. Ensure you have a Pro or Business subscription");
				console.log("   2. Contact Cursor support to request feature flag activation");
				console.log("   3. Mention: 'Agent SDK feature flag' or 'Agent SDK access'");
				console.log("\n   Support channels:");
				console.log("   - Cursor Community Forum: https://forum.cursor.com");
				console.log("   - Support portal: https://cursor.com/support");
			} else {
				console.log("⚠️  Different error occurred:");
				console.log("   ", err.message);
				console.log("\n   This might indicate the feature flag is enabled,");
				console.log("   but there's another issue (e.g., API key, network, etc.)");
			}
		} else {
			console.error("❌ Unexpected error:", err);
		}
		process.exit(1);
	}
}

checkFeatureFlag().catch(err => {
	console.error("Failed to check feature flag:", err);
	process.exit(1);
});

