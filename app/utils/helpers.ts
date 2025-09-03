export function getErrorMessage(error: any) {
	let message = "An error occurred.";

	if (!error) return message;

	if (error.response && error.response.data && error.response.data.message) {
		return error.response.data.message;
	}

	if (error.data && error.data.message) {
		return error.data.message;
	}

	if (error?.message) {
		return error.message;
	}

	if (error?.errors) {
		return error.errors.map((e: any) => e.message).join(", ");
	}

	return message;
}
