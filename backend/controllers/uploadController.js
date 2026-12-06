
const uploadEventImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please select an image to upload."
            });
        }

        const imageUrl =
            `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;

        return res.status(200).json({
            success: true,
            message: "Event image uploaded successfully!",
            image: imageUrl,
            filename: req.file.filename
        });

    } catch (error) {
        console.error("Upload Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Image upload failed."
        });
    }
};

module.exports = { uploadEventImage };
